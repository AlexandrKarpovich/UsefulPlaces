import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Фикс для иконок маркеров
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Кастомные иконки для разных категорий
const categoryIcons = {
    'грибы': '🍄',
    'ягоды': '🫐',
    'рыбалка': '🎣',
    'другое': '📍'
};

const createCustomIcon = (category) => {
    // Используем Unicode escape sequences для emoji
    const iconEmojis = {
        'грибы': '\uD83C\uDF44',    // 🍄
        'ягоды': '\uD83E\uDED0',    // 🫐
        'рыбалка': '\uD83C\uDFA3',  // 🎣
        'другое': '\uD83D\uDCCD'    // 📍
    };

    const emoji = iconEmojis[category] || '\uD83D\uDCCD';

    const svgString = `
      <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="15" fill="white" stroke="#3b82f6" stroke-width="2"/>
        <text x="16" y="22" text-anchor="middle" font-size="14" font-family="Arial, sans-serif">${emoji}</text>
      </svg>
    `;

    // Правильное кодирование в base64
    const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));

    return new Icon({
        iconUrl: `data:image/svg+xml;base64,${svgBase64}`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
    });
};

function MapEvents({ onMapClick }) {
    useMapEvents({
        click: (e) => {
            const { lat, lng } = e.latlng;
            onMapClick(lat, lng);
        },
    });
    return null;
}

export function MapComponent({
                                 notes,
                                 onMapClick,
                                 onNoteClick,
                                 position,
                                 mapStyle,
                                 onMapStyleChange,
                                 onThemeToggle,
                                 isDarkTheme,
                                 onAddNote
                             }) {
    // Определяем URL тайлов в зависимости от выбранного стиля
    const getTileLayerUrl = () => {
        switch (mapStyle) {
            case 'satellite':
                return {
                    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                    attribution: 'Tiles &copy; Esri'
                };
            case 'terrain':
                return {
                    url: 'https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png',
                    attribution: 'Map tiles by <a href="http://stamen.com">Stamen Design</a>'
                };
            default: // standard
                return {
                    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                };
        }
    };

    const tileConfig = getTileLayerUrl();

    return (
        <div className="h-full w-full relative">
            {/* Кнопки управления на карте */}
            <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-3">
                {/* Кнопка добавления заметки (только если передана функция) */}
                {onAddNote && (
                    <button
                        onClick={onAddNote}
                        className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg shadow-lg transition-colors"
                        title="Добавить заметку"
                    >
                        <span className="text-lg font-bold">+</span>
                    </button>
                )}

                {/* Переключатель стиля карты */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-2">
                    <div className="flex gap-1">
                        <button
                            onClick={() => onMapStyleChange('standard')}
                            className={`p-2 rounded transition-colors ${
                                mapStyle === 'standard'
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                            title="Стандартная карта"
                        >
                            <span className="text-sm">🗺️</span>
                        </button>
                        <button
                            onClick={() => onMapStyleChange('satellite')}
                            className={`p-2 rounded transition-colors ${
                                mapStyle === 'satellite'
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                            title="Спутниковая карта"
                        >
                            <span className="text-sm">🛰️</span>
                        </button>
                        <button
                            onClick={() => onMapStyleChange('terrain')}
                            className={`p-2 rounded transition-colors ${
                                mapStyle === 'terrain'
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                            title="Рельефная карта"
                        >
                            <span className="text-sm">⛰️</span>
                        </button>
                    </div>
                </div>

                {/* Переключатель темы */}
                <button
                    onClick={onThemeToggle}
                    className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 p-3 rounded-lg shadow-lg transition-colors"
                    title={isDarkTheme ? 'Светлая тема' : 'Темная тема'}
                >
                    {isDarkTheme ? (
                        <span className="text-lg">☀️</span>
                    ) : (
                        <span className="text-lg">🌙</span>
                    )}
                </button>
            </div>

            <MapContainer
                center={[position.lat, position.lng]}
                zoom={position.zoom}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
            >
                <TileLayer
                    attribution={tileConfig.attribution}
                    url={tileConfig.url}
                />

                <MapEvents onMapClick={onMapClick} />

                {notes.map((note) => (
                    <Marker
                        key={note.id}
                        position={[note.latitude, note.longitude]}
                        icon={createCustomIcon(note.category)}
                        eventHandlers={{
                            click: () => onNoteClick(note),
                        }}
                    >
                        <Popup>
                            <div className="p-2 min-w-[200px]">
                                <h3 className="font-bold text-lg mb-1 dark:text-gray-900">{note.title}</h3>
                                <p className="text-gray-600 mb-2 dark:text-gray-700">{note.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {categoryIcons[note.category]} {note.category}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {new Date(note.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}



// import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// import { Icon } from 'leaflet';
// import 'leaflet/dist/leaflet.css';
//
// // Фикс для иконок маркеров
// delete Icon.Default.prototype._getIconUrl;
// Icon.Default.mergeOptions({
//     iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//     iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//     shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });
//
// // Кастомные иконки для разных категорий
// const categoryIcons = {
//     'грибы': '🍄',
//     'ягоды': '🫐',
//     'рыбалка': '🎣',
//     'другое': '📍'
// };
//
// const createCustomIcon = (category) => {
//     // Используем Unicode escape sequences для emoji
//     const iconEmojis = {
//         'грибы': '\uD83C\uDF44',    // 🍄
//         'ягоды': '\uD83E\uDED0',    // 🫐
//         'рыбалка': '\uD83C\uDFA3',  // 🎣
//         'другое': '\uD83D\uDCCD'    // 📍
//     };
//
//     const emoji = iconEmojis[category] || '\uD83D\uDCCD';
//
//     const svgString = `
//       <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="16" cy="16" r="15" fill="white" stroke="#3b82f6" stroke-width="2"/>
//         <text x="16" y="22" text-anchor="middle" font-size="14" font-family="Arial, sans-serif">${emoji}</text>
//       </svg>
//     `;
//
//     // Правильное кодирование в base64
//     const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));
//
//     return new Icon({
//         iconUrl: `data:image/svg+xml;base64,${svgBase64}`,
//         iconSize: [32, 32],
//         iconAnchor: [16, 32],
//     });
// };
//
// function MapEvents({ onMapClick }) {
//     useMapEvents({
//         click: (e) => {
//             const { lat, lng } = e.latlng;
//             onMapClick(lat, lng);
//         },
//     });
//     return null;
// }
//
// export function MapComponent({ notes, onMapClick, onNoteClick, position, mapStyle }) {
//     // Определяем URL тайлов в зависимости от выбранного стиля
//     const getTileLayerUrl = () => {
//         switch (mapStyle) {
//             case 'satellite':
//                 return {
//                     url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
//                     attribution: 'Tiles &copy; Esri'
//                 };
//             case 'terrain':
//                 return {
//                     url: 'https://stamen-tiles-{s}.a.ssl.fastly.net/terrain/{z}/{x}/{y}{r}.png',
//                     attribution: 'Map tiles by <a href="http://stamen.com">Stamen Design</a>'
//                 };
//             default: // standard
//                 return {
//                     url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
//                     attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//                 };
//         }
//     };
//
//     const tileConfig = getTileLayerUrl();
//
//     return (
//         <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
//             <MapContainer
//                 center={[position.lat, position.lng]}
//                 zoom={position.zoom}
//                 style={{ height: '100%', width: '100%' }}
//                 className="z-0"
//             >
//                 <TileLayer
//                     attribution={tileConfig.attribution}
//                     url={tileConfig.url}
//                 />
//
//                 <MapEvents onMapClick={onMapClick} />
//
//                 {notes.map((note) => (
//                     <Marker
//                         key={note.id}
//                         position={[note.latitude, note.longitude]}
//                         icon={createCustomIcon(note.category)}
//                         eventHandlers={{
//                             click: () => onNoteClick(note),
//                         }}
//                     >
//                         <Popup>
//                             <div className="p-2 min-w-[200px]">
//                                 <h3 className="font-bold text-lg mb-1 dark:text-gray-900">{note.title}</h3>
//                                 <p className="text-gray-600 mb-2 dark:text-gray-700">{note.description}</p>
//                                 <div className="flex justify-between items-center">
//                   <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                     {categoryIcons[note.category]} {note.category}
//                   </span>
//                                     <span className="text-xs text-gray-500">
//                     {new Date(note.createdAt).toLocaleDateString()}
//                   </span>
//                                 </div>
//                             </div>
//                         </Popup>
//                     </Marker>
//                 ))}
//             </MapContainer>
//         </div>
//     );
// }



// import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// import { Icon } from 'leaflet';
// import 'leaflet/dist/leaflet.css';
//
// // Фикс для иконок маркеров
// delete Icon.Default.prototype._getIconUrl;
// Icon.Default.mergeOptions({
//     iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//     iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
//     shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });
//
// // Кастомные иконки для разных категорий
// const categoryIcons = {
//     'грибы': '🍄',
//     'ягоды': '🫐',
//     'рыбалка': '🎣',
//     'другое': '📍'
// };
//
// const createCustomIcon = (category) => {
//     // Используем Unicode escape sequences для emoji
//     const iconEmojis = {
//         'грибы': '\uD83C\uDF44',    // 🍄
//         'ягоды': '\uD83E\uDED0',    // 🫐
//         'рыбалка': '\uD83C\uDFA3',  // 🎣
//         'другое': '\uD83D\uDCCD'    // 📍
//     };
//
//     const emoji = iconEmojis[category] || '\uD83D\uDCCD';
//
//     const svgString = `
//       <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="16" cy="16" r="15" fill="white" stroke="#3b82f6" stroke-width="2"/>
//         <text x="16" y="22" text-anchor="middle" font-size="14" font-family="Arial, sans-serif">${emoji}</text>
//       </svg>
//     `;
//
//     // Правильное кодирование в base64
//     const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));
//
//     return new Icon({
//         iconUrl: `data:image/svg+xml;base64,${svgBase64}`,
//         iconSize: [32, 32],
//         iconAnchor: [16, 32],
//     });
// };
//
// function MapEvents({ onMapClick }) {
//     useMapEvents({
//         click: (e) => {
//             const { lat, lng } = e.latlng;
//             onMapClick(lat, lng);
//         },
//     });
//     return null;
// }
//
// export function MapComponent({ notes, onMapClick, onNoteClick, position }) {
//     return (
//         <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
//             <MapContainer
//                 center={[position.lat, position.lng]}
//                 zoom={position.zoom}
//                 style={{ height: '100%', width: '100%' }}
//                 className="z-0"
//             >
//                 {/*Todo: сделать что бы можно было менять стили карты*/}
//                 {/*<TileLayer*/}
//                 {/*    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'*/}
//                 {/*    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"*/}
//                 {/*/>*/}
//
//                 {/*<TileLayer*/}
//                 {/*    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'*/}
//                 {/*    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"*/}
//                 {/*/>*/}
//
//                 {/*<TileLayer*/}
//                 {/*    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | 🇷🇺 Россия'*/}
//                 {/*    url="https://tile.openstreetmap.ru/osm/{z}/{x}/{y}.png"*/}
//                 {/*/>*/}
//
//                 <TileLayer
//                     attribution='&copy; <a href="https://2gis.ru">2GIS</a> | 🇷🇺 Россия'
//                     url="https://tile2.maps.2gis.com/tiles?x={x}&y={y}&z={z}"
//                 />
//
//                 <MapEvents onMapClick={onMapClick} />
//
//                 {notes.map((note) => (
//                     <Marker
//                         key={note.id}
//                         position={[note.latitude, note.longitude]}
//                         icon={createCustomIcon(note.category)}
//                         eventHandlers={{
//                             click: () => onNoteClick(note),
//                         }}
//                     >
//                         <Popup>
//                             <div className="p-2 min-w-[200px]">
//                                 <h3 className="font-bold text-lg mb-1">{note.title}</h3>
//                                 <p className="text-gray-600 mb-2">{note.description}</p>
//                                 <div className="flex justify-between items-center">
//                   <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                     {categoryIcons[note.category]} {note.category}
//                   </span>
//                                     <span className="text-xs text-gray-500">
//                     {new Date(note.createdAt).toLocaleDateString()}
//                   </span>
//                                 </div>
//                             </div>
//                         </Popup>
//                     </Marker>
//                 ))}
//             </MapContainer>
//         </div>
//     );
// }