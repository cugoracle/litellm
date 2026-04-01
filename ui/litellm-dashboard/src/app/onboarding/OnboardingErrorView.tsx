"use client";

import { useI18n } from "@/contexts/I18nContext";
import { Alert, Button } from "antd";
import React from "react";

export function OnboardingErrorView() {
  const { t } = useI18n();

  return (
    <div className="mx-auto w-full max-w-md mt-10">
      <Alert
        type="error"
        message={t("onboarding.failedToLoadInvitation")}
        description={t("onboarding.invitationInvalidOrExpired")}
        showIcon
      />
      <div className="mt-4">
        <Button href="/ui/login">{t("common.backToLogin")}</Button>
      </div>
    </div>
  );
}