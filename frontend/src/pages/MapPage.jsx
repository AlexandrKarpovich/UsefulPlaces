import { MapComponent } from '../components/Map/MapComponent'
import { NoteList } from '../components/NoteList/NoteList'

export function MapPage({
                            notes,
                            onNoteSelect,
                            selectedNote,
                            mapPosition,
                            mapStyle,
                            isDarkTheme,
                            onMapStyleChange,
                            onThemeToggle
                        }) {
    return (
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            <div className="flex-1">
                <MapComponent
                    notes={notes}
                    onMapClick={() => {}} // Отключаем добавление на публичной карте
                    onNoteClick={onNoteSelect}
                    position={mapPosition}
                    mapStyle={mapStyle}
                    onMapStyleChange={onMapStyleChange}
                    onThemeToggle={onThemeToggle}
                    isDarkTheme={isDarkTheme}
                    onAddNote={undefined} // Не передаем функцию добавления
                />
            </div>
            <div className="w-full md:w-80">
                <NoteList
                    notes={notes}
                    onNoteSelect={onNoteSelect}
                    onNoteEdit={() => {}} // Отключаем редактирование
                    onNoteDelete={() => {}} // Отключаем удаление
                    selectedNote={selectedNote}
                />
            </div>
        </div>
    )
}





// import { MapComponent } from '../components/Map/MapComponent'
// import { NoteList } from '../components/NoteList/NoteList'
//
// export function MapPage({
//                             notes,
//                             onNoteSelect,
//                             selectedNote,
//                             mapPosition,
//                             mapStyle,
//                             isDarkTheme,
//                             onMapStyleChange,
//                             onThemeToggle
//                         }) {
//     return (
//         <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
//             <div className="flex-1">
//                 <MapComponent
//                     notes={notes}
//                     onMapClick={() => {}} // Отключаем добавление на публичной карте
//                     onNoteClick={onNoteSelect}
//                     position={mapPosition}
//                     mapStyle={mapStyle}
//                     onMapStyleChange={onMapStyleChange}
//                     onThemeToggle={onThemeToggle}
//                     isDarkTheme={isDarkTheme}
//                     onAddNote={() => {}} // Скрываем кнопку добавления
//                 />
//             </div>
//             <div className="w-full md:w-80">
//                 <NoteList
//                     notes={notes}
//                     onNoteSelect={onNoteSelect}
//                     onNoteEdit={() => {}} // Отключаем редактирование
//                     onNoteDelete={() => {}} // Отключаем удаление
//                     selectedNote={selectedNote}
//                 />
//             </div>
//         </div>
//     )
// }





// import { MapComponent } from '../components/Map/MapComponent'
// import { NoteList } from '../components/NoteList/NoteList'
//
// export function MapPage({
//                             notes,
//                             onNoteSelect,
//                             mapPosition,
//                             mapStyle,
//                             isDarkTheme
//                         }) {
//     return (
//         <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
//             <div className="flex-1">
//                 <MapComponent
//                     notes={notes}
//                     onMapClick={() => {}} // Отключаем добавление на публичной карте
//                     onNoteClick={onNoteSelect}
//                     position={mapPosition}
//                     mapStyle={mapStyle}
//                     onMapStyleChange={() => {}} // Передаем через пропсы если нужно
//                     onThemeToggle={() => {}} // Передаем через пропсы
//                     isDarkTheme={isDarkTheme}
//                     onAddNote={() => {}} // Скрываем кнопку добавления
//                 />
//             </div>
//             <div className="w-full md:w-80">
//                 <NoteList
//                     notes={notes}
//                     onNoteSelect={onNoteSelect}
//                     onNoteEdit={() => {}} // Отключаем редактирование
//                     onNoteDelete={() => {}} // Отключаем удаление
//                     selectedNote={selectedNote}
//                 />
//             </div>
//         </div>
//     )
// }