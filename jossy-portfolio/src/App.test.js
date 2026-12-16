import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeAll(() => {
  window.scrollTo = jest.fn();
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("renders Yosef Tanu portfolio hero and primary navigation", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Yosef Tanu/i })
  ).toBeInTheDocument();

  const primaryNav = screen.getByRole("navigation", {
    name: /Primary navigation/i,
  });
  expect(
    within(primaryNav).getByRole("link", { name: /^About$/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /Explore Projects/i })
  ).toBeInTheDocument();
});

test("filters featured projects and opens case study modal", async () => {
  render(<App />);
  const jsTab = screen.getByRole("tab", { name: /^JavaScript$/i });
  await userEvent.click(jsTab);

  expect(
    screen.getByRole("heading", { name: /TaskFlow/i })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: /Advanced Redux Calculator/i })
  ).not.toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", { name: /View Case Study/i })
  );
  const dialog = screen.getByRole("dialog");
  expect(dialog).toBeInTheDocument();
  expect(
    within(dialog).getByRole("heading", { name: /TaskFlow/i, level: 3 })
  ).toBeInTheDocument();
});

test("navigates to About page and displays skills", async () => {
  render(<App />);
  const primaryNav = screen.getByRole("navigation", {
    name: /Primary navigation/i,
  });
  await userEvent.click(
    within(primaryNav).getByRole("link", { name: /^About$/i })
  );
  expect(
    screen.getByRole("heading", { name: /Skills & Capabilities/i })
  ).toBeInTheDocument();
});
