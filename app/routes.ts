import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),
  route("about", "./routes/about.tsx"),
  route("signup", "./routes/signup.tsx"),
  route("login", "./routes/login.tsx"),
  route("profile", "./routes/profile.tsx"),
  // Note: API routes for Better Auth are handled directly by the server, not through React Router
] satisfies RouteConfig;
