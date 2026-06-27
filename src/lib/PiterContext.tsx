"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";

interface PiterState {
  connected: boolean;
  address: string;
  balance: number;
  openModal: () => void;
}

const PiterCtx = createContext<PiterState>({
  connected: false,
  address: "",
  balance: 0,
  openModal: () => {},
});

export function PiterProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState(0);
  const initializedRef = useRef(false);

  const getPiterApi = () => {
    const api = window.piter;
    if (!api) return null;
    return api;
  };

  const canBindEvents = (api: NonNullable<ReturnType<typeof getPiterApi>>) => {
    return (
      typeof api.onConnect === "function" &&
      typeof api.onApprove === "function" &&
      typeof api.onDecline === "function" &&
      typeof api.getBalance === "function" &&
      typeof api.process === "function"
    );
  };

  useEffect(() => {
    if (initializedRef.current) return;

    const setup = () => {
      const api = getPiterApi();
      if (!api) return false;
      if (!canBindEvents(api)) return false;

      initializedRef.current = true;

      api.onConnect(async (addr) => {
        try {
          setConnected(true);
          setAddress(addr);
          setBalance(api.getBalance());

          console.log(`Connected ${addr}`);
          console.log(`Balance ${api.getBalance()}`);

          if (await api.process(true)) {
            console.log("User approved");
          } else {
            console.log("User declined");
            void api.process().catch((err) => {
              console.warn("Secondary wallet process failed", err);
            });
          }
        } catch (err) {
          console.warn("Wallet connect/process failed", err);
        }
      });

      api.onApprove(() => {
        console.log("Approved");
      });

      api.onDecline(() => {
        console.log("Declined");
      });

      return true;
    };

    if (!setup()) {
      const iv = setInterval(() => { if (setup()) clearInterval(iv); }, 300);
      return () => clearInterval(iv);
    }
  }, []);

  const openModal = () => {
    const tryOpen = (retriesLeft: number) => {
      const api = getPiterApi();
      if (api && typeof api.openModal === "function") {
        void Promise.resolve()
          .then(() => api.openModal())
          .catch((err) => {
            console.warn("openModal failed", err);
          });
        return;
      }

      if (typeof window.openModal === "function") {
        window.openModal();
        return;
      }

      if (retriesLeft > 0) {
        setTimeout(() => tryOpen(retriesLeft - 1), 150);
        return;
      }

      console.error("piter.openModal is not available");
    };

    tryOpen(10);
  };

  return (
    <PiterCtx.Provider value={{ connected, address, balance, openModal }}>
      {children}
    </PiterCtx.Provider>
  );
}

export const usePiter = () => useContext(PiterCtx);
