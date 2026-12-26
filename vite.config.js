import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { handler as leetcodeStatsHandler } from "./netlify/functions/leetcode-stats.js";

function localLeetCodeFunction() {
  return {
    name: "local-leetcode-function",
    configureServer(server) {
      server.middlewares.use(
        "/.netlify/functions/leetcode-stats",
        async (request, response, next) => {
          try {
            const result = await leetcodeStatsHandler({
              httpMethod: request.method,
            });
            response.writeHead(result.statusCode, result.headers);
            response.end(result.body);
          } catch (error) {
            next(error);
          }
        },
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localLeetCodeFunction()],
});
