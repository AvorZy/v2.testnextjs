import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-8xl font-bold text-white">404</h1>
      <p className="mt-4 text-xl text-gray-400">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-500 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
