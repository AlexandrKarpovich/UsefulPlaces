import { useState, useCallback, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { MapPage } from './pages/MapPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { NoteForm } from './components/NoteForm/NoteForm';

function App() {
    const [notes, setNotes] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);
    const [editingNote, setEditingNote] = useState(null);
    const [isDarkTheme, setIsDarkTheme] = useState(false);
    const [mapStyle, setMapStyle] = useState('standard');
    const [isAdmin, setIsAdmin] = useState(false);

    const [mapPosition, setMapPosition] = useState({
        lat: 44.9521,
        lng: 34.1024,
        zoom: 9
    });

    // Эффект для темы
    useEffect(() => {
        const root = document.documentElement;
        if (isDarkTheme) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDarkTheme]);

    // Функция входа
    const handleLogin = (username, password) => {
        // Простая проверка (в реальном приложении нужно через бэкенд)
        if (username === 'admin' && password === 'admin') {
            setIsAdmin(true);
            return true;
        }
        return false;
    };

    const generateId = () => Math.random().toString(36).substr(2, 9);

    // ДОБАВЛЯЕМ НЕДОСТАЮЩИЕ ФУНКЦИИ:
    const handleMapClick = useCallback((lat, lng) => {
        setSelectedPosition({ lat, lng });
        setEditingNote(null);
        setIsFormOpen(true);
    }, []);

    const handleSaveNote = useCallback((data) => {
        const now = new Date();

        if (editingNote) {
            setNotes(prev => prev.map(note =>
                note.id === editingNote.id
                    ? { ...note, ...data, updatedAt: now }
                    : note
            ));
            setEditingNote(null);
        } else {
            const newNote = {
                ...data,
                id: generateId(),
                createdAt: now,
                updatedAt: now,
            };
            setNotes(prev => [...prev, newNote]);
        }

        setSelectedPosition(null);
    }, [editingNote]);

    const handleNoteSelect = useCallback((note) => {
        setSelectedNote(note);
        setMapPosition(prev => ({
            ...prev,
            lat: note.latitude,
            lng: note.longitude,
            zoom: 15
        }));
    }, []);

    const handleNoteEdit = useCallback((note) => {
        setEditingNote(note);
        setIsFormOpen(true);
    }, []);

    const handleNoteDelete = useCallback((noteId) => {
        setNotes(prev => prev.filter(note => note.id !== noteId));
        if (selectedNote?.id === noteId) {
            setSelectedNote(null);
        }
    }, [selectedNote]);

    const handleFormClose = useCallback(() => {
        setIsFormOpen(false);
        setSelectedPosition(null);
        setEditingNote(null);
    }, []);

    return (
        <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
            <Header />

            <Routes>
                {/* Публичная карта */}
                <Route path="/" element={
                    <MapPage
                        notes={notes}
                        onNoteSelect={handleNoteSelect}
                        selectedNote={selectedNote}
                        mapPosition={mapPosition}
                        mapStyle={mapStyle}
                        isDarkTheme={isDarkTheme}
                        onMapStyleChange={setMapStyle}
                        onThemeToggle={() => setIsDarkTheme(!isDarkTheme)}
                    />
                } />

                {/* Админка */}
                <Route path="/admin" element={
                    isAdmin ? (
                        <AdminPage
                            notes={notes}
                            onNoteSelect={handleNoteSelect}
                            onNoteEdit={handleNoteEdit}
                            onNoteDelete={handleNoteDelete}
                            onMapClick={handleMapClick}
                            selectedNote={selectedNote}
                            mapPosition={mapPosition}
                            mapStyle={mapStyle}
                            isDarkTheme={isDarkTheme}
                            onMapStyleChange={setMapStyle}
                            onThemeToggle={() => setIsDarkTheme(!isDarkTheme)}
                            onAddNote={() => setIsFormOpen(true)}
                        />
                    ) : (
                        <Navigate to="/admin/login" />
                    )
                } />

                {/* Страница входа */}
                <Route path="/admin/login" element={
                    <LoginPage onLogin={handleLogin} />
                } />
            </Routes>

            {/* Форма заметки (только для админа) */}
            {isAdmin && (
                <NoteForm
                    isOpen={isFormOpen}
                    onClose={handleFormClose}
                    onSave={handleSaveNote}
                    position={selectedPosition}
                    editNote={editingNote}
                />
            )}
        </div>
    );
}

export default App;


// import { useState, useCallback, useEffect } from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { Header } from './components/Header/Header';
// import { MapPage } from './pages/MapPage';
// import { AdminPage } from './pages/AdminPage';
// import { LoginPage } from './pages/LoginPage';
// import { NoteForm } from './components/NoteForm/NoteForm';
//
// function App() {
//     const [notes, setNotes] = useState([]);
//     const [isFormOpen, setIsFormOpen] = useState(false);
//     const [selectedPosition, setSelectedPosition] = useState(null);
//     const [selectedNote, setSelectedNote] = useState(null);
//     const [editingNote, setEditingNote] = useState(null);
//     const [isDarkTheme, setIsDarkTheme] = useState(false);
//     const [mapStyle, setMapStyle] = useState('standard');
//     const [isAdmin, setIsAdmin] = useState(false); // Состояние авторизации
//
//     const [mapPosition, setMapPosition] = useState({
//         lat: 44.9521,
//         lng: 34.1024,
//         zoom: 9
//     });
//
//     // Функция входа
//     const handleLogin = (username, password) => {
//         // Здесь будет проверка логина/пароля
//         if (username === 'admin' && password === 'admin') {
//             setIsAdmin(true);
//         }
//     };
//
//     // Остальные функции без изменений...
//     const generateId = () => Math.random().toString(36).substr(2, 9);
//     const handleMapClick = useCallback((lat, lng) => {
//         setSelectedPosition({ lat, lng });
//         setEditingNote(null);
//         setIsFormOpen(true);
//     }, []);
//     // ... остальные функции
//
//     return (
//         <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
//             <Header />
//
//             <Routes>
//                 {/* Публичная карта */}
//                 <Route path="/" element={
//                     <MapPage
//                         notes={notes}
//                         onNoteSelect={handleNoteSelect}
//                         mapPosition={mapPosition}
//                         mapStyle={mapStyle}
//                         isDarkTheme={isDarkTheme}
//                     />
//                 } />
//
//                 {/* Админка */}
//                 <Route path="/admin" element={
//                     isAdmin ? (
//                         <AdminPage
//                             notes={notes}
//                             onNoteSelect={handleNoteSelect}
//                             onNoteEdit={handleNoteEdit}
//                             onNoteDelete={handleNoteDelete}
//                             onMapClick={handleMapClick}
//                             mapPosition={mapPosition}
//                             mapStyle={mapStyle}
//                             isDarkTheme={isDarkTheme}
//                             onAddNote={() => setIsFormOpen(true)}
//                         />
//                     ) : (
//                         <Navigate to="/admin/login" />
//                     )
//                 } />
//
//                 {/* Страница входа */}
//                 <Route path="/admin/login" element={
//                     <LoginPage onLogin={handleLogin} />
//                 } />
//             </Routes>
//
//             {/* Форма заметки (только для админа) */}
//             {isAdmin && (
//                 <NoteForm
//                     isOpen={isFormOpen}
//                     onClose={handleFormClose}
//                     onSave={handleSaveNote}
//                     position={selectedPosition}
//                     editNote={editingNote}
//                 />
//             )}
//         </div>
//     );
// }
//
// export default App;


// import {useState, useCallback, useEffect} from 'react';
// import { MapPin, Plus, Moon, Sun, Map } from 'lucide-react';
// import { MapComponent } from './components/Map/MapComponent';
// import { NoteForm } from './components/NoteForm/NoteForm';
// import { NoteList } from './components/NoteList/NoteList';
//
// function App() {
//     const [notes, setNotes] = useState([]);
//     const [isFormOpen, setIsFormOpen] = useState(false);
//     const [selectedPosition, setSelectedPosition] = useState(null);
//     const [selectedNote, setSelectedNote] = useState(null);
//     const [editingNote, setEditingNote] = useState(null);
//
//     // Новые состояния для темы и стиля карты
//     const [isDarkTheme, setIsDarkTheme] = useState(false);
//     const [mapStyle, setMapStyle] = useState('standard'); // standard, satellite, terrain
//
//     // Эффект для применения темы к корневому элементу
//     useEffect(() => {
//         const root = document.documentElement;
//         if (isDarkTheme) {
//             root.classList.add('dark');
//         } else {
//             root.classList.remove('dark');
//         }
//     }, [isDarkTheme]);
//
//     const [mapPosition, setMapPosition] = useState({
//         lat: 44.9521,
//         lng: 34.1024,
//         zoom: 9
//     });
//
//     const generateId = () => Math.random().toString(36).substr(2, 9);
//
//     const handleMapClick = useCallback((lat, lng) => {
//         setSelectedPosition({ lat, lng });
//         setEditingNote(null);
//         setIsFormOpen(true);
//     }, []);
//
//     const handleSaveNote = useCallback((data) => {
//         const now = new Date();
//
//         if (editingNote) {
//             // Редактирование существующей заметки
//             setNotes(prev => prev.map(note =>
//                 note.id === editingNote.id
//                     ? { ...note, ...data, updatedAt: now }
//                     : note
//             ));
//             setEditingNote(null);
//         } else {
//             // Создание новой заметки
//             const newNote = {
//                 ...data,
//                 id: generateId(),
//                 createdAt: now,
//                 updatedAt: now,
//             };
//             setNotes(prev => [...prev, newNote]);
//         }
//
//         setSelectedPosition(null);
//     }, [editingNote]);
//
//     const handleNoteSelect = useCallback((note) => {
//         setSelectedNote(note);
//         setMapPosition(prev => ({
//             ...prev,
//             lat: note.latitude,
//             lng: note.longitude,
//             zoom: 15
//         }));
//     }, []);
//
//     const handleNoteEdit = useCallback((note) => {
//         setEditingNote(note);
//         setIsFormOpen(true);
//     }, []);
//
//     const handleNoteDelete = useCallback((noteId) => {
//         setNotes(prev => prev.filter(note => note.id !== noteId));
//         if (selectedNote?.id === noteId) {
//             setSelectedNote(null);
//         }
//     }, [selectedNote]);
//
//     const handleFormClose = useCallback(() => {
//         setIsFormOpen(false);
//         setSelectedPosition(null);
//         setEditingNote(null);
//     }, []);
//
//     return (
//         <div className="h-screen flex flex-col bg-gray-100">
//
//             {/*<header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 z-10 transition-colors">*/}
//             {/*    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">*/}
//             {/*        <div className="flex justify-between items-center h-16">*/}
//             {/*            <div className="flex items-center gap-2">*/}
//             {/*                <MapPin className="h-8 w-8 text-blue-600 dark:text-blue-400"/>*/}
//             {/*                <div>*/}
//             {/*                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">*/}
//             {/*                        Полезные места*/}
//             {/*                    </h1>*/}
//             {/*                    <p className="text-sm text-gray-500 dark:text-gray-400">*/}
//             {/*                        Отмечайте интересные места*/}
//             {/*                    </p>*/}
//             {/*                </div>*/}
//             {/*            </div>*/}
//
//             {/*            <div className="flex items-center gap-3">*/}
//             {/*                /!* Переключатель стиля карты *!/*/}
//             {/*                <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">*/}
//             {/*                    <button*/}
//             {/*                        onClick={() => setMapStyle('standard')}*/}
//             {/*                        className={`p-2 rounded-md transition-colors ${*/}
//             {/*                            mapStyle === 'standard'*/}
//             {/*                                ? 'bg-white dark:bg-gray-600 shadow-sm'*/}
//             {/*                                : 'hover:bg-gray-200 dark:hover:bg-gray-600'*/}
//             {/*                        }`}*/}
//             {/*                        title="Стандартная карта"*/}
//             {/*                    >*/}
//             {/*                        <Map size={16}*/}
//             {/*                             className={mapStyle === 'standard' ? 'text-blue-600' : 'text-gray-500'}/>*/}
//             {/*                    </button>*/}
//             {/*                    <button*/}
//             {/*                        onClick={() => setMapStyle('satellite')}*/}
//             {/*                        className={`p-2 rounded-md transition-colors ${*/}
//             {/*                            mapStyle === 'satellite'*/}
//             {/*                                ? 'bg-white dark:bg-gray-600 shadow-sm'*/}
//             {/*                                : 'hover:bg-gray-200 dark:hover:bg-gray-600'*/}
//             {/*                        }`}*/}
//             {/*                        title="Спутниковая карта"*/}
//             {/*                    >*/}
//             {/*                        <span className="text-sm">🛰️</span>*/}
//             {/*                    </button>*/}
//             {/*                    <button*/}
//             {/*                        onClick={() => setMapStyle('terrain')}*/}
//             {/*                        className={`p-2 rounded-md transition-colors ${*/}
//             {/*                            mapStyle === 'terrain'*/}
//             {/*                                ? 'bg-white dark:bg-gray-600 shadow-sm'*/}
//             {/*                                : 'hover:bg-gray-200 dark:hover:bg-gray-600'*/}
//             {/*                        }`}*/}
//             {/*                        title="Рельефная карта"*/}
//             {/*                    >*/}
//             {/*                        <span className="text-sm">⛰️</span>*/}
//             {/*                    </button>*/}
//             {/*                </div>*/}
//
//             {/*                /!* Переключатель темы *!/*/}
//             {/*                <button*/}
//             {/*                    onClick={() => setIsDarkTheme(!isDarkTheme)}*/}
//             {/*                    className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"*/}
//             {/*                    title={isDarkTheme ? 'Светлая тема' : 'Темная тема'}*/}
//             {/*                >*/}
//             {/*                    {isDarkTheme ? (*/}
//             {/*                        <Sun size={18} className="text-yellow-500"/>*/}
//             {/*                    ) : (*/}
//             {/*                        <Moon size={18} className="text-gray-600"/>*/}
//             {/*                    )}*/}
//             {/*                </button>*/}
//             {/*            </div>*/}
//             {/*        </div>*/}
//             {/*    </div>*/}
//             {/*</header>*/}
//
//             <header
//                 className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 z-10 transition-colors">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="flex items-center h-12 gap-3">
//                         <MapPin className="h-6 w-6 text-blue-600 dark:text-blue-400"/>
//                         <div className="flex items-center gap-2">
//                             <h1 className="text-lg font-bold text-gray-900 dark:text-white">
//                                 Полезные места
//                             </h1>
//                             <span className="text-sm text-gray-500 dark:text-gray-400">
//                                 пользуйтесь и добовляйте новые
//                             </span>
//                         </div>
//                     </div>
//                 </div>
//             </header>
//
//             {/* Main Content */}
//             <div className="flex-1 flex flex-col md:flex-row gap-4 p-4 overflow-hidden">
//                 {/* Map */}
//                 <div className="flex-1 h-2/3 md:h-full rounded-lg overflow-hidden">
//                     <MapComponent
//                         notes={notes}
//                         onMapClick={handleMapClick}
//                         onNoteClick={handleNoteSelect}
//                         position={mapPosition}
//                         mapStyle={mapStyle}  // Добавляем этот пропс
//                     />
//                 </div>
//
//                 {/* Notes List */}
//                 <div className="w-full md:w-80 h-1/3 md:h-full">
//                     <NoteList
//                         notes={notes}
//                         onNoteSelect={handleNoteSelect}
//                         onNoteEdit={handleNoteEdit}
//                         onNoteDelete={handleNoteDelete}
//                         selectedNote={selectedNote}
//                     />
//                 </div>
//             </div>
//
//             {/* Note Form Modal */}
//             <NoteForm
//                 isOpen={isFormOpen}
//                 onClose={handleFormClose}
//                 onSave={handleSaveNote}
//                 position={selectedPosition}
//                 editNote={editingNote}
//             />
//         </div>
//     );
// }
//
// export default App;
//
//
// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'
// //
// // function App() {
// //   const [count, setCount] = useState(0)
// //
// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }
// //
// // export default App
