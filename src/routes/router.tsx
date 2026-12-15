import { createBrowserRouter } from 'react-router-dom';
import { LoginPage } from './pages';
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
            path: '/',
            element: <div className="p-6">Crowd Management System</div>,
          },
        ],
      },
    ],
  },
]);
