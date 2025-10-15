package storage

import (
	"encoding/json"
	"fmt"
	"os"
	"sync"
	"time"
)

type JSONStorage struct {
	filePath string
	mu       sync.RWMutex
}

func NewJSONStorage(filePath string) *JSONStorage {
	return &JSONStorage{
		filePath: filePath,
	}
}

func (s *JSONStorage) readNotes() ([]Note, error) {
	s.mu.RLock()
	defer s.mu.RUnlock()

	data, err := os.ReadFile(s.filePath)
	if err != nil {
		if os.IsNotExist(err) {
			return []Note{}, nil
		}
		return nil, err
	}

	var notes []Note
	if err := json.Unmarshal(data, &notes); err != nil {
		return nil, err
	}

	return notes, nil
}

func (s *JSONStorage) writeNotes(notes []Note) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	data, err := json.MarshalIndent(notes, "", "  ")
	if err != nil {
		return err
	}

	return os.WriteFile(s.filePath, data, 0644)
}

func (s *JSONStorage) CreateNote(note Note) error {
	notes, err := s.readNotes()
	if err != nil {
		return err
	}

	note.ID = fmt.Sprintf("%d", time.Now().UnixNano())
	note.CreatedAt = time.Now()
	note.UpdatedAt = time.Now()
	note.Status = "pending"

	notes = append(notes, note)
	return s.writeNotes(notes)
}

func (s *JSONStorage) GetNotes() ([]Note, error) {
	return s.readNotes()
}

func (s *JSONStorage) GetApprovedNotes() ([]Note, error) {
	notes, err := s.readNotes()
	if err != nil {
		return nil, err
	}

	var approved []Note
	for _, note := range notes {
		if note.Status == "approved" {
			approved = append(approved, note)
		}
	}

	return approved, nil
}

func (s *JSONStorage) UpdateNoteStatus(id string, status string) error {
	notes, err := s.readNotes()
	if err != nil {
		return err
	}

	for i, note := range notes {
		if note.ID == id {
			notes[i].Status = status
			notes[i].UpdatedAt = time.Now()
			return s.writeNotes(notes)
		}
	}

	return fmt.Errorf("note not found")
}

func (s *JSONStorage) GetPendingNotes() ([]Note, error) {
	notes, err := s.readNotes()
	if err != nil {
		return nil, err
	}

	var pending []Note
	for _, note := range notes {
		if note.Status == "pending" {
			pending = append(pending, note)
		}
	}

	return pending, nil
}
