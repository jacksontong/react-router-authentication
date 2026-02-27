import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, Plugin } from "vite";
import path from "path";

// Better Auth middleware plugin
function betterAuthPlugin(): Plugin {
  return {
    name: "better-auth-middleware",
    configureServer: async (server) => {
      const { auth } = await import("./app/lib/auth.server");

      return () => {
        server.middlewares.use((req, res, next) => {
          if (req.url?.startsWith("/api/auth/")) {
            // Collect body data
            const chunks: any[] = [];
            req.on("data", (chunk) => chunks.push(chunk));
            req.on("end", async () => {
              try {
                const body =
                  chunks.length > 0 ? Buffer.concat(chunks).toString() : undefined;
                const url = new URL(req.url!, `http://${req.headers.host}`);
                const request = new Request(url, {
                  method: req.method,
                  headers: req.headers as HeadersInit,
                  body:
                    body && req.method !== "GET" && req.method !== "HEAD"
                      ? body
                      : undefined,
                });

                const response = await auth.handler(request);
                response.headers.forEach((value, key) => res.setHeader(key, value));
                res.statusCode = response.status;
                res.end(await response.text());
              } catch (error) {
                console.error("Better Auth error:", error);
                res.statusCode = 500;
                res.end(JSON.stringify({ error: "Internal Server Error" }));
              }
            });
          } else {
            next();
          }
        });
      };
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), betterAuthPlugin(), reactRouter()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./app"),
    },
  },
  ssr: {
    noExternal: ["better-auth"],
  },
});
