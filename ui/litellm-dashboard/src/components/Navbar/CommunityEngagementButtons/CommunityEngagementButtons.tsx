import { useDisableShowPrompts } from "@/app/(dashboard)/hooks/useDisableShowPrompts";
import { useI18n } from "@/contexts/I18nContext";
import { GithubOutlined, SlackOutlined } from "@ant-design/icons";
import { Button } from "antd";
import React from "react";

export const CommunityEngagementButtons: React.FC = () => {
  const disableShowPrompts = useDisableShowPrompts();
  const { t } = useI18n();

  // Hide buttons if prompts are disabled
  if (disableShowPrompts) {
    return null;
  }

  return (
    <>
      <Button
        href="https://www.litellm.ai/support"
        target="_blank"
        rel="noopener noreferrer"
        icon={<SlackOutlined />}
        className="shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/50 transition-shadow"
      >
        {t("community.joinSlack")}
      </Button>
      <Button
        href="https://github.com/BerriAI/litellm"
        target="_blank"
        rel="noopener noreferrer"
        className="shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/50 transition-shadow"
        icon={<GithubOutlined />}
      >
        {t("community.starOnGitHub")}
      </Button>
    </>
  );
};
