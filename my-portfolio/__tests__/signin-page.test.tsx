import { render, screen } from "@testing-library/react";
import type { ClientSafeProvider } from "next-auth/react";
import { getProviders, signIn } from "next-auth/react";
import SignIn from "../app/api/auth/signin/page";

jest.mock("next-auth/react", () => ({
  getProviders: jest.fn(),
  signIn: jest.fn(),
}));

type ProvidersResult = Record<string, ClientSafeProvider> | null;
const mockedGetProviders = getProviders as unknown as jest.Mock<Promise<ProvidersResult>>;
const mockedSignIn = signIn as unknown as jest.Mock;

describe("sign-in page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders an explicit message when no providers are configured", async () => {
    mockedGetProviders.mockResolvedValue({});
    render(<SignIn />);

    expect(await screen.findByText(/No sign-in providers are currently configured/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to portfolio" })).toHaveAttribute("href", "/");
  });

  test("renders an error message when loading providers fails", async () => {
    mockedGetProviders.mockRejectedValue(new Error("network failure"));
    render(<SignIn />);

    expect(await screen.findByText(/Unable to load sign-in providers right now/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to portfolio" })).toHaveAttribute("href", "/");
  });

  test("renders provider button and triggers signIn when configured", async () => {
    mockedGetProviders.mockResolvedValue({
      github: {
        id: "github",
        name: "GitHub",
        type: "oauth",
        signinUrl: "/api/auth/signin/github",
        callbackUrl: "/api/auth/callback/github",
      },
    });
    render(<SignIn />);

    const button = await screen.findByRole("button", { name: "Sign in with GitHub" });
    button.click();
    expect(mockedSignIn).toHaveBeenCalledWith("github");
  });
});
