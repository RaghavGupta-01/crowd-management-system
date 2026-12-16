import { createBrowserRouter, Navigate } from 'react-router-dom';
import { SiteProvider } from '../context/SiteProvider';
import { SocketProvider } from '../context/SocketProvider';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../pages/Login/LoginPage';
import { pages } from './pages';
import { ProtectedRoute } from './ProtectedRoute';
import { RouteErrorBoundary } from './RouteErrorBoundary';

export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: (
              <SocketProvider>
                <SiteProvider>
                  <AppLayout />
                </SiteProvider>
              </SocketProvider>
            ),
            children: [
              {
                index: true,
                element: <Navigate to="/overview" replace />,
              },
              ...pages.map(({ path, element }) => ({ path, element })),
            ],
          },
        ],
      },
    ],
  },
]);
