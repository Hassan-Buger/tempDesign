import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";
import Redis from "ioredis";
import { randomUUID } from "node:crypto";

const {
  REDIS_URL,
  MAIL_DOMAIN,
  ADDRESS_TTL_SECONDS = "3600",
  MAX_MESSAGE_BYTES = "1048576",
  SMTP_PORT = "2525",
} = process.env;
if (!REDIS_URL || !MAIL_DOMAIN) throw new Error("REDIS_URL and MAIL_DOMAIN are required");

const TTL = Number(ADDRESS_TTL_SECONDS);
const redis = new Redis(REDIS_URL);

const reject = (responseCode, message) => Object.assign(new Error(message), { responseCode });

// Receive-only server: never relays, and accepts mail only for addresses the API created
const server = new SMTPServer({
  authOptional: true,
  disabledCommands: ["AUTH"],
  size: Number(MAX_MESSAGE_BYTES),
  banner: "tempmail receiver",
  logger: false,

  onRcptTo(address, _session, callback) {
    const to = address.address.toLowerCase();
    if (!to.endsWith(`@${MAIL_DOMAIN}`)) return callback(reject(550, "Relay denied"));
    redis
      .exists(`addr:${to}`)
      .then((exists) => callback(exists ? null : reject(550, "Mailbox unknown")), callback);
  },

  onData(stream, session, callback) {
    simpleParser(stream)
      .then(async (parsed) => {
        const receivedAt = new Date();
        const pipeline = redis.multi();

        for (const rcpt of session.envelope.rcptTo) {
          const to = rcpt.address.toLowerCase();
          const id = randomUUID();
          const message = {
            id,
            to,
            from: parsed.from?.text ?? "",
            subject: parsed.subject || "(no subject)",
            date: (parsed.date ?? receivedAt).toISOString(),
            // Plain text only in this version. HTML mail is not rendered, which avoids XSS.
            text: (parsed.text ?? "").slice(0, 50000),
          };
          pipeline.set(`msg:${id}`, JSON.stringify(message), "EX", TTL);
          pipeline.zadd(`inbox:${to}`, receivedAt.getTime(), id);
          pipeline.expire(`inbox:${to}`, TTL);
        }

        await pipeline.exec();
        callback();
      })
      .catch((err) => callback(err.responseCode ? err : reject(451, "Temporary failure, please retry")));
  },
});

server.on("error", (err) => console.error("smtp error:", err.message));
server.listen(Number(SMTP_PORT), "0.0.0.0", () => console.log(`Mail receiver listening on ${SMTP_PORT}`));
