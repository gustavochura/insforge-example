import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("sports", "routes/sports.tsx"),
] satisfies RouteConfig;
