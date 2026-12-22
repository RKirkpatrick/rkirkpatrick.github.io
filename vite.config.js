import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");
	return {
		plugins: [react()],
		envPrefix: ["VITE_", "REACT_APP_"],
		define: {
			"process.env.REACT_APP_AUTHOR": JSON.stringify(
				env.REACT_APP_AUTHOR || ""
			),
			"process.env.REACT_APP_SLOGAN": JSON.stringify(
				env.REACT_APP_SLOGAN || ""
			),
		},
		server: {
			port: 3000,
		},
		build: {
			outDir: "docs",
			emptyOutDir: true,
			sourcemap: false,
		},
		test: {
			globals: true,
			environment: "jsdom",
			setupFiles: "./src/setupTests.js",
		},
	};
});
