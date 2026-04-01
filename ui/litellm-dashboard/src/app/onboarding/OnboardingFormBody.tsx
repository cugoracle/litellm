"use client";

import { useI18n } from "@/contexts/I18nContext";
import { Alert, Button, Card, Form, Input, Typography } from "antd";
import React from "react";

type OnboardingFormBodyProps = {
  variant: "signup" | "reset_password";
  userEmail: string;
  isPending: boolean;
  claimError: string | null;
  onSubmit: (values: { password: string }) => void;
};

export function OnboardingFormBody({
  variant,
  userEmail,
  isPending,
  claimError,
  onSubmit,
}: OnboardingFormBodyProps) {
  const [form] = Form.useForm();
  const { t } = useI18n();

  React.useEffect(() => {
    if (userEmail) {
      form.setFieldValue("user_email", userEmail);
    }
  }, [form, userEmail]);

  const title = variant === "reset_password" ? t("onboarding.resetPassword") : t("onboarding.signUp");
  const subtitle =
    variant === "reset_password" ? t("onboarding.resetPasswordSubtitle") : t("onboarding.signUpSubtitle");
  const passwordHelp =
    variant === "reset_password" ? t("onboarding.resetPasswordHelp") : t("onboarding.signUpHelp");

  return (
    <div className="mx-auto w-full max-w-md mt-10">
      <Card>
        <Typography.Title level={5} className="text-center mb-5">
          🔮 LiteLLM
        </Typography.Title>
        <Typography.Title level={3}>{title}</Typography.Title>
        <Typography.Text>{subtitle}</Typography.Text>

        {variant === "signup" && (
          <Alert
            className="mt-4"
            type="info"
            message={t("onboarding.sso")}
            description={
              <div className="flex justify-between items-center">
                <span>{t("onboarding.ssoEnterpriseTier")}</span>
                <Button
                  type="primary"
                  size="small"
                  href="https://forms.gle/W3U4PZpJGFHWtHyA9"
                  target="_blank"
                >
                  {t("onboarding.getFreeTrial")}
                </Button>
              </div>
            }
            showIcon
          />
        )}

        <Form className="mt-10 mb-5" layout="vertical" form={form} onFinish={(values) => onSubmit({ password: values.password })}>
          <Form.Item label={t("onboarding.emailAddress")} name="user_email">
            <Input type="email" disabled />
          </Form.Item>

          <Form.Item
            label={t("onboarding.password")}
            name="password"
            rules={[{ required: true, message: t("onboarding.passwordRequired") }]}
            help={passwordHelp}
          >
            <Input.Password />
          </Form.Item>

          {claimError && <Alert type="error" message={claimError} showIcon className="mb-4" />}

          <div className="mt-10">
            <Button htmlType="submit" loading={isPending}>
              {title}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}