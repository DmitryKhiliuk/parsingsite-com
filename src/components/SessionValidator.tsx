"use client";

import { useEffect, useRef, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";

export function SessionValidator() {
  const { data: session, status } = useSession();
  const isLoggingOutRef = useRef(false);

  const performLogout = useCallback(async () => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;
    console.log("Session invalid, logging out");

    // Сначала очищаем сессию NextAuth
    await signOut({ redirect: false });

    // Затем редиректим на главную
    window.location.href = "/";
  }, []);

  // Проверка ошибок в сессии - самый важный механизм
  useEffect(() => {
    if (session && (session as any).error) {
      console.log("Session error detected:", (session as any).error);
      performLogout();
    }
  }, [session, performLogout]);

  // Проверяем сессию только при фокусе на вкладку
  useEffect(() => {
    if (status !== "authenticated") return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && status === "authenticated") {
        // Просто обновляем сессию - session callback проверит токен
        void fetch("/api/auth/session", { cache: "no-store" });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [status]);

  return null;
}
