import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="py-16 text-center">
      <p className="text-sm font-semibold text-primary-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <Link to="/" className="mt-6 inline-block font-medium text-primary-600 hover:underline">
        Back to home
      </Link>
    </section>
  );
}
