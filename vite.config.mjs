
import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputFile = path.resolve(__dirname, "dist/main.js");

export default defineConfig({
    base: "/Expense_Tracker/",

    build: {
        outDir: "vite-build",
    },

    plugins: [
        {
            name: "reload-on-typescript-output",

            configureServer(server) {
                server.watcher.add(outputFile);

                const reload = (file) => {
                    if (path.resolve(file) === outputFile) {
                        server.ws.send({ type: "full-reload" });
                    }
                };

                server.watcher.on("change", reload);
                server.watcher.on("add", reload);
                server.watcher.on("unlink", reload);
            },
        },
    ],
});
