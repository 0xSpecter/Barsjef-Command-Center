import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

type Routes = Record<string, string>;
export const ROUTES: Routes = {
    home: "/",
    notFound: "*",
    send: '/send',
    templates: '/templates'
}

export default [
    layout("layouts/layout.tsx", [
        index("routes/home/home.tsx"),
        route(ROUTES.notFound, "routes/not-found/not-found.tsx"),
        route(ROUTES.send, 'routes/send/send.tsx'),
        route(ROUTES.templates, 'routes/templates/templates.tsx'),
    ]),
] satisfies RouteConfig;
