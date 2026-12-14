import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// base "./" + один файл: dist/index.html открывается двойным кликом (file://)
export default defineConfig({ base: "./", plugins: [react(), viteSingleFile()] });
