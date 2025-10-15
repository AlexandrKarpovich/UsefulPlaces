import { MapComponent } from '../components/Map/MapComponent'
import { NoteList } from '../components/NoteList/NoteList'

export function AdminPage({
                              notes,
                              onNoteSelect,
                              onNoteEdit,
                              onNoteDelete,
                              onMapClick,
                              selectedNote,
                              mapPosition,
                              mapStyle,
                              isDarkTheme,
                              onMapStyleChange,
                              onThemeToggle,
                              onAddNote
                          }) {
    return (
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            <div className="flex-1">
                <MapComponent
                    notes={notes}
                    onMapClick={onMapClick}
                    onNoteClick={onNoteSelect}
                    position={mapPosition}
                    mapStyle={mapStyle}
                    onMapStyleChange={onMapStyleChange}
                    onThemeToggle={onThemeToggle}
                    isDarkTheme={isDarkTheme}
                    onAddNote={onAddNote} // Передаем функцию добавления
                />
            </div>
            <div className="w-full md:w-80">
                <NoteList
                    notes={notes}
                    onNoteSelect={onNoteSelect}
                    onNoteEdit={onNoteEdit}
                    onNoteDelete={onNoteDelete}
                    selectedNote={selectedNote}
                />
            </div>
        </div>
    )
}



// import { MapComponent } from '../components/Map/MapComponent'
// import { NoteList } from '../components/NoteList/NoteList'
//
// export function AdminPage({
//                               notes,
//                               onNoteSelect,
//                               onNoteEdit,
//                               onNoteDelete,
//                               onMapClick,
//                               selectedNote,
//                               mapPosition,
//                               mapStyle,
//                               isDarkTheme,
//                               onMapStyleChange,
//                               onThemeToggle,
//                               onAddNote
//                           }) {
//     return (
//         <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
//             <div className="flex-1">
//                 <MapComponent
//                     notes={notes}
//                     onMapClick={onMapClick}
//                     onNoteClick={onNoteSelect}
//                     position={mapPosition}
//                     mapStyle={mapStyle}
//                     onMapStyleChange={onMapStyleChange}
//                     onThemeToggle={onThemeToggle}
//                     isDarkTheme={isDarkTheme}
//                     onAddNote={onAddNote}
//                 />
//             </div>
//             <div className="w-full md:w-80">
//                 <NoteList
//                     notes={notes}
//                     onNoteSelect={onNoteSelect}
//                     onNoteEdit={onNoteEdit}
//                     onNoteDelete={onNoteDelete}
//                     selectedNote={selectedNote}
//                 />
//             </div>
//         </div>
//     )
// }



// import { useState } from 'react'
// import { MapComponent } from '../components/Map/MapComponent'
// import { NoteList } from '../components/NoteList/NoteList'
//
// export function AdminPage({
//                               notes,
//                               onNoteSelect,
//                               onNoteEdit,
//                               onNoteDelete,
//                               onMapClick,
//                               mapPosition,
//                               mapStyle,
//                               isDarkTheme,
//                               onAddNote
//                           }) {
//     return (
//         <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
//             <div className="flex-1">
//                 <MapComponent
//                     notes={notes}
//                     onMapClick={onMapClick}
//                     onNoteClick={onNoteSelect}
//                     position={mapPosition}
//                     mapStyle={mapStyle}
//                     onMapStyleChange={() => {}}
//                     onThemeToggle={() => {}}
//                     isDarkTheme={isDarkTheme}
//                     onAddNote={onAddNote}
//                 />
//             </div>
//             <div className="w-full md:w-80">
//                 <NoteList
//                     notes={notes}
//                     onNoteSelect={onNoteSelect}
//                     onNoteEdit={onNoteEdit}
//                     onNoteDelete={onNoteDelete}
//                     selectedNote={selectedNote}
//                 />
//             </div>
//         </div>
//     )
// }