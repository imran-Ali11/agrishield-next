import Link from 'next/link';
import { Home, Sprout } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🌾</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">404</h1>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Page Not Found</h2>
        <p className="text-gray-500 mb-2">یہ صفحہ موجود نہیں ہے</p>
        <p className="text-gray-400 text-sm mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
          >
            <Home size={16} /> Go Home
          </Link>
          <Link
            href="/crops"
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-5 py-2.5 rounded-xl transition-colors"
          >
            <Sprout size={16} /> View Crops
          </Link>
        </div>
      </div>
    </div>
  );
}
