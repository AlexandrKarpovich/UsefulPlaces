package bot

import (
	"UsefulPlaces/backend/storage"
	"bytes"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
)

type TelegramBot struct {
	token   string
	storage *storage.JSONStorage
	baseURL string
}

func NewTelegramBot(token string, storage *storage.JSONStorage) *TelegramBot {
	return &TelegramBot{
		token:   token,
		storage: storage,
		baseURL: "https://api.telegram.org/bot" + token,
	}
}

type Update struct {
	UpdateID int     `json:"update_id"`
	Message  Message `json:"message"`
}

type Message struct {
	MessageID int       `json:"message_id"`
	From      User      `json:"from"`
	Chat      Chat      `json:"chat"`
	Text      string    `json:"text"`
	Location  *Location `json:"location"`
}

type User struct {
	ID        int64  `json:"id"`
	FirstName string `json:"first_name"`
	Username  string `json:"username"`
}

type Chat struct {
	ID int64 `json:"id"`
}

type Location struct {
	Latitude  float64 `json:"latitude"`
	Longitude float64 `json:"longitude"`
}

type SendMessageRequest struct {
	ChatID int64  `json:"chat_id"`
	Text   string `json:"text"`
}

func (b *TelegramBot) HandleWebhook(w http.ResponseWriter, r *http.Request) {
	var update Update
	if err := json.NewDecoder(r.Body).Decode(&update); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	if update.Message.Location != nil {
		b.handleLocation(update.Message)
	} else {
		b.handleText(update.Message)
	}

	w.WriteHeader(http.StatusOK)
}

func (b *TelegramBot) handleLocation(msg Message) {
	// Отправляем инструкцию
	text := `📍 Вы поделились локацией! Теперь отправьте информацию в формате:
    
Категория: [грибы/ягоды/рыбалка/другое]
Название: [название места]
Описание: [подробное описание]

Пример:
Категория: грибы
Название: Белые грибы в сосновом лесу
Описание: Много белых грибов, собирали в сентябре`

	b.sendMessage(msg.Chat.ID, text)
}

func (b *TelegramBot) handleText(msg Message) {
	// Парсим сообщение пользователя
	note, err := b.parseNoteMessage(msg.Text, msg.From, msg.Chat.ID)
	if err != nil {
		b.sendMessage(msg.Chat.ID, "❌ Неверный формат. Используйте шаблон как в инструкции.")
		return
	}

	// Сохраняем заявку
	if err := b.storage.CreateNote(*note); err != nil {
		log.Printf("Error creating note: %v", err)
		b.sendMessage(msg.Chat.ID, "❌ Ошибка при сохранении заявки.")
		return
	}

	b.sendMessage(msg.Chat.ID, "✅ Заявка отправлена на модерацию! Админ проверит ее и добавит на карту.")
}

func (b *TelegramBot) parseNoteMessage(text string, user User, chatID int64) (*storage.Note, error) {
	// Простой парсинг текста
	// В реальном приложении нужно сделать более надежный парсинг
	var category, title, description string

	// Пример простого парсинга (можно улучшить)
	lines := splitLines(text)
	for _, line := range lines {
		if startsWith(line, "Категория:") {
			category = trimPrefix(line, "Категория:")
		} else if startsWith(line, "Название:") {
			title = trimPrefix(line, "Название:")
		} else if startsWith(line, "Описание:") {
			description = trimPrefix(line, "Описание:")
		}
	}

	if category == "" || title == "" {
		return nil, fmt.Errorf("invalid format")
	}

	// В реальном приложении нужно хранить локацию из предыдущего сообщения
	// Для простоты используем фиктивные координаты
	return &storage.Note{
		UserID:      user.ID,
		Username:    user.Username,
		Title:       title,
		Description: description,
		Category:    category,
		Latitude:    44.9521, // В реальном приложении брать из предыдущего сообщения
		Longitude:   34.1024,
	}, nil
}

func (b *TelegramBot) sendMessage(chatID int64, text string) {
	msg := SendMessageRequest{
		ChatID: chatID,
		Text:   text,
	}

	jsonData, _ := json.Marshal(msg)
	http.Post(b.baseURL+"/sendMessage", "application/json", bytes.NewReader(jsonData))
}

// Вспомогательные функции
func splitLines(s string) []string {
	var lines []string
	start := 0
	for i, c := range s {
		if c == '\n' {
			lines = append(lines, s[start:i])
			start = i + 1
		}
	}
	lines = append(lines, s[start:])
	return lines
}

func startsWith(s, prefix string) bool {
	return len(s) >= len(prefix) && s[0:len(prefix)] == prefix
}

func trimPrefix(s, prefix string) string {
	if startsWith(s, prefix) {
		return s[len(prefix):]
	}
	return s
}
