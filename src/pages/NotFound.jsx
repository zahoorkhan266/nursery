import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const NotFound = () => {
    return (
        <PageTransition>
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-9xl font-bold text-[var(--color-primary)] mb-4">404</h1>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
                <p className="text-gray-500 max-w-md mb-8">
                    Oops! The page you are looking for might have been moved, deleted, or possibly never existed.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-primary)] text-white rounded-md font-medium hover:bg-green-700 transition-colors"
                >
                    <Home className="w-5 h-5" />
                    Go Back Home
                </Link>
            </div>
        </PageTransition>
    );
};

export default NotFound;
