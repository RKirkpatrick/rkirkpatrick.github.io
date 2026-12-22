import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App";

beforeEach(() => {
	globalThis.fetch = vi.fn(() =>
		Promise.resolve({
			json: () =>
				Promise.resolve({
					stargazers_count: 1,
					forks_count: 0,
					description: "Mock repo",
					language: "JavaScript",
				}),
		})
	);
});

afterEach(() => {
	vi.restoreAllMocks();
});

test("renders About heading and author link", async () => {
	render(
		<BrowserRouter>
			<HelmetProvider>
				<App />
			</HelmetProvider>
		</BrowserRouter>
	);

	expect(
		await screen.findByRole("heading", { name: /^about$/i })
	).toBeInTheDocument();
	expect(screen.getAllByText(/Ryan Kirkpatrick/i).length).toBeGreaterThan(0);
});
