import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

type Routes = Record<string, string | any>;
export const ROUTES: Routes = {
    home: "/",
    notFound: "*",
    send: '/send',

    templates: '/templates',
    template: '/templates/:slug',
}

export default [
    layout("layouts/layout.tsx", [
        index("routes/home/home.tsx"),

        route(ROUTES.notFound, "routes/not-found/not-found.tsx"),

        route(ROUTES.send, 'routes/send/send.tsx'),

        route(ROUTES.templates, 'routes/templates/templates.tsx'),
        route(ROUTES.template, 'routes/template/template.tsx'),
    ]),
] satisfies RouteConfig;
