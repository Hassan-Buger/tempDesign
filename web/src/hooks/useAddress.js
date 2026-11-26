import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createAddress, deleteAddress, getMessage, listMessages } from "../api.js";

const STORAGE_KEY = "tempmail.current";

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && saved.expiresAt > Date.now() ? saved : null;
  } catch {
    return null;
  }
}

// Holds the current address, its countdown, the inbox and the open message
export function useAddress() {
  const [current, setCurrent] = useState(loadSaved);
  const [now, setNow] = useState(() => Date.now());
  const [openId, setOpenId] = useState(null);
  // Snapshot of the slip being replaced, so it can fall away while the new one arrives
  const [retiring, setRetiring] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = current ? Math.max(0, Math.floor((current.expiresAt - now) / 1000)) : 0;
  const expired = !!current && remaining === 0;

  const save = (value) => {
    setCurrent(value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  };

  // Retire the old address on the server, then issue a new one
  const create = useMutation({
    mutationFn: async () => {
      if (current) await deleteAddress(current.address).catch(() => {});
      return createAddress();
    },
    onSuccess: (data) => {
      if (current) {
        setRetiring({
          current,
          total: current.total ?? 3600,
          remaining,
          expired: false,
          inbox: { data: inbox.data, isError: inbox.isError },
        });
        setTimeout(() => setRetiring(null), 800);
      }
      save({
        address: data.address,
        total: data.expiresIn,
        expiresAt: Date.now() + data.expiresIn * 1000,
      });
      setOpenId(null);
    },
  });

  const inbox = useQuery({
    queryKey: ["inbox", current?.address],
    queryFn: () => listMessages(current.address),
    enabled: !!current && !expired,
    refetchInterval: 5000,
    retry: false,
  });

  const message = useQuery({
    queryKey: ["message", openId],
    queryFn: () => getMessage(openId),
    enabled: !!openId,
  });

  return {
    current,
    remaining,
    total: current?.total ?? 3600,
    expired,
    create,
    inbox,
    message,
    openId,
    setOpenId,
    retiring,
  };
}
