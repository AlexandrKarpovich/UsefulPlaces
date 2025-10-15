import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 z-10 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-12">
                    <div className="flex items-center gap-3">
                        <MapPin className="h-6 w-6 text-blue-600 dark:text-blue-400"/>
                        <div className="flex items-center gap-2">
                            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                                Полезные места
                            </h1>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                пользуйтесь и добавляйте новые места через бота
              </span>
                        </div>
                    </div>

                    <nav className="flex gap-4">
                        <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">
                            Карта
                        </Link>
                        <Link to="/admin" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">
                            Админка
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}