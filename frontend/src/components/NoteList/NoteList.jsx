import { Search, Filter, Trash2, Edit, MapPin } from 'lucide-react';

const categoryIcons = {
    'грибы': '🍄',
    'ягоды': '🫐',
    'рыбалка': '🎣',
    'другое': '📍'
};

export function NoteList({ notes, onNoteSelect, onNoteEdit, onNoteDelete, selectedNote }) {
    return (
        <div className="h-full flex flex-col bg-white rounded-lg shadow-lg">
            <div className="p-4 border-b">
                <h2 className="text-lg font-semibold mb-3">Мои заметки ({notes.length})</h2>

                <div className="flex gap-2 mb-3">
                    <div className="flex-1 relative">
                        <Search size={16} className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Поиск заметок..."
                            className="w-full pl-8 pr-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <button className="p-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <Filter size={16} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {notes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-32 text-gray-500">
                        <MapPin size={32} className="mb-2 opacity-50" />
                        <p className="text-sm">Нажмите на карту чтобы добавить заметку</p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                className={`p-3 cursor-pointer transition-colors group ${
                                    selectedNote?.id === note.id
                                        ? 'bg-blue-50 border-r-2 border-blue-500'
                                        : 'hover:bg-gray-50'
                                }`}
                                onClick={() => onNoteSelect(note)}
                            >
                                <div className="flex items-start justify-between mb-1">
                                    <h3 className="font-medium text-gray-900 flex items-center gap-1">
                                        <span>{categoryIcons[note.category]}</span>
                                        {note.title}
                                    </h3>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onNoteEdit(note);
                                            }}
                                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                                        >
                                            <Edit size={12} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onNoteDelete(note.id);
                                            }}
                                            className="p-1 hover:bg-red-100 rounded transition-colors"
                                        >
                                            <Trash2 size={12} className="text-red-600" />
                                        </button>
                                    </div>
                                </div>

                                {note.description && (
                                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                        {note.description}
                                    </p>
                                )}

                                <div className="flex justify-between items-center">
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {note.category}
                  </span>
                                    <span className="text-xs text-gray-500">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}