import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 3000,
    open: "/example/index.html",
  },

  plugins: [
    {
      name: "redirect-example",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (
            req.originalUrl === "/" ||
            req.originalUrl === "/index.html" ||
            req.originalUrl === "/example" ||
            req.originalUrl === "/example/"
          ) {
            res.statusCode = 302;
            res.setHeader("Location", "/example/index.html");
            res.end();
            return;
          }
          next();
        });
      },
    },
  ],
});
