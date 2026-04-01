import React from "react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LOCALE_STORAGE_KEY } from "@/contexts/I18nContext";
import { renderWithProviders, screen, waitFor } from "../../../tests/test-utils";
import { OnboardingFormBody } from "./OnboardingFormBody";

const defaultProps = {
  variant: "signup" as const,
  userEmail: "test@example.com",
  isPending: false,
  claimError: null,
  onSubmit: vi.fn(),
};

describe("OnboardingFormBody", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it("should show 'Sign Up' heading for signup variant", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} />);
    expect(screen.getByRole("heading", { name: "Sign Up" })).toBeInTheDocument();
  });

  it("should show Chinese copy when locale is zh-CN", async () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "zh-CN");
    renderWithProviders(<OnboardingFormBody {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "注册" })).toBeInTheDocument();
    });
    expect(screen.getByRole("link", { name: "免费试用" })).toBeInTheDocument();
  });

  it("should show 'Reset Password' heading for reset_password variant", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} variant="reset_password" />);
    expect(screen.getByRole("heading", { name: "Reset Password" })).toBeInTheDocument();
  });

  it("should show SSO alert for signup variant", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} />);
    expect(screen.getByText("SSO")).toBeInTheDocument();
  });

  it("should hide SSO alert for reset_password variant", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} variant="reset_password" />);
    expect(screen.queryByText("SSO")).not.toBeInTheDocument();
  });

  it("should pre-fill the email field with userEmail", async () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} userEmail="user@example.com" />);
    await waitFor(() => {
      expect(screen.getByLabelText("Email Address")).toHaveValue("user@example.com");
    });
  });

  it("should disable the email field", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} />);
    expect(screen.getByLabelText("Email Address")).toBeDisabled();
  });

  it("should show claimError message when claimError is set", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} claimError="Something went wrong" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("should not show claimError message when claimError is null", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} claimError={null} />);
    expect(screen.queryByText("Something went wrong")).not.toBeInTheDocument();
  });

  it("should show a loading indicator on the submit button when isPending is true", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} isPending={true} />);
    expect(screen.getByRole("img", { name: "loading" })).toBeInTheDocument();
  });

  it("should call onSubmit with the typed password on form submit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderWithProviders(<OnboardingFormBody {...defaultProps} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Password"), "mypassword");
    await user.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ password: "mypassword" }));
    });
  });

  it("should show 'Reset Password' on the submit button for reset_password variant", () => {
    renderWithProviders(<OnboardingFormBody {...defaultProps} variant="reset_password" />);
    expect(screen.getByRole("button", { name: /reset password/i })).toBeInTheDocument();
  });
});
