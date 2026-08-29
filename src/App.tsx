import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { HomePage } from './pages/HomePage';
import { EditorPage } from './pages/EditorPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './styles.css';

const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const editorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/editor/$id',
  component: EditorPage,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/404',
  component: NotFoundPage,
});

const catchAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/*',
  component: NotFoundPage,
});

const routeTree = rootRoute.addChildren([indexRoute, editorRoute, notFoundRoute, catchAllRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return <RouterProvider router={router} />;
}
