"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const COOKIE_CONSENT_KEY = "cookie_consent_accepted";

export default function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(COOKIE_CONSENT_KEY) === "1";
    if (!accepted) setVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-70 border-t border-[#9945FF33] bg-[#070713f2] backdrop-blur px-4 py-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-300">{t("cookie_text")}</p>
        <button
          onClick={acceptCookies}
          className="btn-sol rounded-xl px-4 py-2 text-sm font-bold tracking-wider"
        >
          {t("cookie_accept")}
        </button>
      </div>
    </div>
  );
}
