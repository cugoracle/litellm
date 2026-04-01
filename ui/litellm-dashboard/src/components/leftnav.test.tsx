import { beforeEach, describe, expect, it, vi } from "vitest";
import { LOCALE_STORAGE_KEY } from "@/contexts/I18nContext";
import { renderWithProviders, screen } from "../../tests/test-utils";
import Sidebar from "./leftnav";

vi.mock("@/app/(dashboard)/hooks/organizations/useOrganizations", () => ({
  useOrganizations: () => ({ data: [] }),
}));

vi.mock("@/app/(dashboard)/hooks/teams/useTeams", () => ({
  useTeams: () => ({ data: [] }),
}));

vi.mock("@/app/(dashboard)/hooks/useAuthorized", () => ({
  default: () => ({
    userId: "user-1",
    accessToken: "token-1",
    userRole: "Admin",
  }),
}));

vi.mock("./UsageIndicator", () => ({
  default: () => <div data-testid="usage-indicator" />,
}));

vi.mock("./networking", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./networking")>();
  return {
    ...actual,
    serverRootPath: "",
  };
});

describe("Sidebar", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders English labels by default", async () => {
    renderWithProviders(<Sidebar setPage={vi.fn()} defaultSelectedKey="api-keys" />);

    expect(await screen.findByText("AI Gateway")).toBeInTheDocument();
    expect(await screen.findByText("Virtual Keys")).toBeInTheDocument();
  });

  it("renders Chinese labels when the locale is zh-CN", async () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "zh-CN");
    renderWithProviders(<Sidebar setPage={vi.fn()} defaultSelectedKey="api-keys" />);

    expect(await screen.findByText("AI 网关")).toBeInTheDocument();
    expect(await screen.findByText("虚拟密钥")).toBeInTheDocument();
  });
});