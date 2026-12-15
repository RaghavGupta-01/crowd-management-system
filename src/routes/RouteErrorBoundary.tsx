import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';

export function RouteErrorBoundary() {
  const error = useRouteError();

  let statusCode = 'Error';
  let title = 'Something went wrong';

  if (isRouteErrorResponse(error)) {
    statusCode = String(error.status);
    title = error.status === 404 ? 'Page not found' : error.statusText || title;
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-950 px-4 text-center text-white">
      <p className="text-7xl font-bold tracking-tight text-teal-400 sm:text-8xl">
        {statusCode}
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <Link
        to="/"
        className="mt-8 rounded-[8px] bg-[rgba(0,148,144,1)] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[rgba(0,132,128,1)]"
      >
        Go Back
      </Link>
    </main>
  );
}
