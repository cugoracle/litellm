"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import enUS from "antd/locale/en_US";
import zhCN from "antd/locale/zh_CN";
import { getLocalStorageItem, setLocalStorageItem } from "@/utils/localStorageUtils";
import { messages, supportedLocales, type SupportedLocale } from "@/lib/i18n/messages";

const LOCALE_STORAGE_KEY = "litellm_locale";

type MessageTree = (typeof messages)[SupportedLocale];

type I18nContextValue = {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  t: (key: string) => string;
  antLocale: typeof enUS;
};

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function isSupportedLocale(locale: string | null | undefined): locale is SupportedLocale {
  return !!locale && supportedLocales.includes(locale as SupportedLocale);
}

function detectBrowserLocale(): SupportedLocale {
  if (typeof window === "undefined") {
    return "en";
  }

  const storedLocale = getLocalStorageItem(LOCALE_STORAGE_KEY);
  if (isSupportedLocale(storedLocale)) {
    return storedLocale;
  }

  const browserLocales = window.navigator.languages ?? [window.navigator.language];
  const hasChineseLocale = browserLocales.some((locale) => locale.toLowerCase().startsWith("zh"));
  return hasChineseLocale ? "zh-CN" : "en";
}

function getMessage(tree: MessageTree, key: string): string | undefined {
  return key
    .split(".")
    .reduce<unknown>((currentValue, segment) => {
      if (currentValue && typeof currentValue === "object" && segment in currentValue) {
        return (currentValue as Record<string, unknown>)[segment];
      }
      return undefined;
    }, tree) as string | undefined;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(detectBrowserLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    setLocalStorageItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const localeMessages = messages[locale];

    return {
      locale,
      setLocale: (nextLocale) => setLocaleState(nextLocale),
      t: (key: string) => getMessage(localeMessages, key) ?? getMessage(messages.en, key) ?? key,
      antLocale: locale === "zh-CN" ? zhCN : enUS,
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}

export { LOCALE_STORAGE_KEY };

