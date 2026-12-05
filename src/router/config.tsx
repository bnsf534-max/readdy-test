import type { RouteObject } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import AccessGatewayPage from "@/pages/access-gateway/page";
import GatewayAdminPage from "@/pages/access-gateway/admin/page";
const routes: RouteObject[] = [
  { path: "/", element: <AccessGatewayPage /> },
  { path: "/admin", element: <GatewayAdminPage /> },
  { path: "*", element: <NotFound /> },
];
export default routes;
