import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import Redis from "ioredis";
import { randomBytes } from "node:crypto";

const { REDIS_URL, MAIL_DOMAIN, ADDRESS_TTL_SECONDS = "3600", PORT = "3000" } = process.env;
if (!REDIS_URL || !MAIL_DOMAIN) throw new Error("REDIS_URL and MAIL_DOMAIN are required");

const TTL = Number(ADDRESS_TTL_SECONDS);
const redis = new Redis(REDIS_URL);

// trustProxy: Caddy sits in front, so the real client IP comes from X-Forwarded-For
const app = Fastify({ logger: true, trustProxy: true });
await app.register(rateLimit, { max: 120, timeWindow: "1 minute" });

const LOCAL_RE = /^[a-f0-9]{16}$/;
const UUID_RE = /^[0-9a-f-]{36}$/;

// Only accept addresses we generated on our own domain
function parseAddress(raw) {
  const address = String(raw).toLowerCase();
  const [local, domain] = address.split("@");
  if (!LOCAL_RE.test(local ?? "") || domain !== MAIL_DOMAIN) return null;
  return address;
}

// Create a new address: 16 random hex characters, valid for TTL seconds
app.post(
  "/api/addresses",
  { config: { rateLimit: { max: 10, timeWindow: "1 minute" } } },
  async () => {
    const address = `${randomBytes(8).toString("hex")}@${MAIL_DOMAIN}`;
    await redis.set(`addr:${address}`, "1", "EX", TTL);
    return { address, expiresIn: TTL };
  },
);

// List the inbox (newest first), with short previews only
app.get("/api/addresses/:address/messages", async (req, reply) => {
  const address = parseAddress(req.params.address);
  if (!address || !(await redis.exists(`addr:${address}`))) {
    return reply.code(404).send({ error: "Address not found or expired" });
  }
  const ids = await redis.zrevrange(`inbox:${address}`, 0, 99);
  const raw = ids.length ? await redis.mget(ids.map((id) => `msg:${id}`)) : [];
  const messages = raw.filter(Boolean).map((json) => {
    const m = JSON.parse(json);
    return { id: m.id, from: m.from, subject: m.subject, date: m.date, preview: m.text.slice(0, 140) };
  });
  return { address, expiresIn: await redis.ttl(`addr:${address}`), messages };
});

// Read one full message
app.get("/api/messages/:id", async (req, reply) => {
  if (!UUID_RE.test(req.params.id)) return reply.code(404).send({ error: "Not found" });
  const json = await redis.get(`msg:${req.params.id}`);
  if (!json) return reply.code(404).send({ error: "Message not found or expired" });
  return JSON.parse(json);
});

// Delete an address now, along with its inbox and messages
app.delete("/api/addresses/:address", async (req, reply) => {
  const address = parseAddress(req.params.address);
  if (!address) return reply.code(404).send({ error: "Not found" });
  const ids = await redis.zrange(`inbox:${address}`, 0, -1);
  await redis.del(`addr:${address}`, `inbox:${address}`, ...ids.map((id) => `msg:${id}`));
  return reply.code(204).send();
});

app.get("/api/health", async () => ({ ok: true }));

await app.listen({ host: "0.0.0.0", port: Number(PORT) });
