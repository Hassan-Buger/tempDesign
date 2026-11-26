async function parse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? res.statusText);
  }
  return res.status === 204 ? null : res.json();
}

export const createAddress = () => fetch("/api/addresses", { method: "POST" }).then(parse);

export const listMessages = (address) =>
  fetch(`/api/addresses/${encodeURIComponent(address)}/messages`).then(parse);

export const getMessage = (id) => fetch(`/api/messages/${id}`).then(parse);

export const deleteAddress = (address) =>
  fetch(`/api/addresses/${encodeURIComponent(address)}`, { method: "DELETE" }).then(parse);
