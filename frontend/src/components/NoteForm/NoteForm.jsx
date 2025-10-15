import { useState, useEffect } from 'react';
import { X, MapPin } from 'lucide-react';

const CATEGORIES = [
    { value: 'грибы', label: '🍄 Грибы', color: 'bg-orange-100 text-orange-800' },
    { value: 'ягоды', label: '🫐 Ягоды', color: 'bg-pink-100 text-pink-800' },
    { value: 'рыбалка', label: '🎣 Рыбалка', color: 'bg-blue-100 text-blue-800' },
    { value: 'другое', label: '📍 Другое', color: 'bg-gray-100 text-gray-800' },
];

export function NoteForm({ isOpen, onClose, onSave, position, editNote }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'грибы',
        latitude: 0,
        longitude: 0,
    });

    useEffect(() => {
        if (editNote) {
            setFormData({
                title: editNote.title,
                description: editNote.description,
                category: editNote.category,
                latitude: editNote.latitude,
                longitude: editNote.longitude,
            });
        } else if (position) {
            setFormData(prev => ({
                ...prev,
                latitude: position.lat,
                longitude: position.lng,
            }));
        }
    }, [position, editNote]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        onSave(formData);
        setFormData({
            title: '',
            description: '',
            category: 'грибы',
            latitude: 0,
            longitude: 0,
        });
        onClose();
    };

    const handleClose = () => {
        setFormData({
            title: '',
            description: '',
            category: 'грибы',
            latitude: 0,
            longitude: 0,
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">
                        {editNote ? 'Редактировать заметку' : 'Новая заметка'}
                    </h2>
                    <button
                        onClick={handleClose}
                        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {position && !editNote && (
                        <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                            <MapPin size={16} className="text-blue-600" />
                            <span className="text-sm text-blue-700">
                Координаты: {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
              </span>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Категория *
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category.value}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, category: category.value }))}
                                    className={`p-2 rounded-lg border transition-all ${
                                        formData.category === category.value
                                            ? `${category.color} border-transparent shadow-md`
                                            : 'bg-white border-gray-300 hover:border-gray-400'
                                    }`}
                                >
                                    {category.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Название *
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="Например: Белые грибы в сосновом лесу"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Описание
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Дополнительная информация, сезон, особенности..."
                            rows={3}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            {editNote ? 'Сохранить' : 'Добавить'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}