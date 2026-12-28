import React from "react";
import { render, screen } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SessionsScreen from "@/screens/SessionsScreen";
import { fetchSessions } from "@/services/sessionsApi";
import { makeSession } from "@/testUtils/fixtures";

jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(() => Promise.resolve(null)),
    setItem: jest.fn(() => Promise.resolve()),
    removeItem: jest.fn(() => Promise.resolve()),
  },
}));
jest.mock("@/services/sessionsApi", () => ({ fetchSessions: jest.fn() }));
jest.mock("@/services/bookingsApi", () => ({
  fetchBookings: jest.fn().mockResolvedValue([]),
}));
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({ session: { user: { id: "user-1" } }, loading: false }),
}));
jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
}));

jest.setTimeout(60000);

const mockFetch = fetchSessions as jest.Mock;

function renderScreen() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={client}>
      <SessionsScreen />
    </QueryClientProvider>,
  );
}

describe("SessionsScreen", () => {
  beforeEach(() => jest.clearAllMocks());

  it("shows the sessions from the service", async () => {
    mockFetch.mockResolvedValue([
      makeSession({ id: 1 }),
      makeSession({ id: 2, subject: "Calculus 1", category: "Math" }),
    ]);
    renderScreen();
    expect(
      await screen.findByText("Data Structures", {}, { timeout: 20000 }),
    ).toBeTruthy();
    expect(screen.getByText("Calculus 1")).toBeTruthy();
    expect(screen.getByText("2 sessions this week")).toBeTruthy();
  });

  it("shows the error view with Retry when the service fails", async () => {
    mockFetch.mockRejectedValue(new Error("Network request failed"));
    renderScreen();
    expect(
      await screen.findByText("Network request failed", {}, { timeout: 20000 }),
    ).toBeTruthy();
    expect(screen.getByText("Retry")).toBeTruthy();
  });
});
