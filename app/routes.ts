import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/dashboard.tsx"),
  route("tournaments/:tournamentTitle", "routes/tournament.tsx"),
  route("players", "routes/players.tsx"),
] satisfies RouteConfig;
