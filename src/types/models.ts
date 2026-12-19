//ПОЛЬЗОВАТЕЛИ И ОТНОШЕНИЯ

export type UserStatus = "online" | "idle" | "dnd" | "offline"; // Сетевые статусы

export interface CustomStatus {
  text?: string;             // Текст кастомного статуса (например, "Кодю проект")
  emoji?: string;            // Эмодзи статуса
  expiresAt?: string;        // Время автоматического сброса статуса
}

export interface User {
  id: string;                // Уникальный ID пользователя
  username: string;          // Уникальный системный логин
  displayName?: string;      // Отображаемое глобальное имя
  avatarUrl?: string;        // Ссылка на глобальный аватар
  bannerUrl?: string;        // Ссылка на баннер профиля
  bio?: string;              // Описание профиля ("Обо мне")
  status: UserStatus;        // Текущий статус
  customStatus?: CustomStatus; // Кастомный статус с текстом и эмодзи
  isBot?: boolean;           // Является ли аккаунт ботом (бейдж BOT)
  createdAt: string;         // Дата регистрации аккаунта
}

export type RelationshipType =
  | "friend"                 // Подтвержденный друг
  | "blocked"                // Заблокированный пользователь
  | "incoming_request"       // Входящая заявка в друзья
  | "outgoing_request";      // Исходящая заявка в друзья

export interface Relationship {
  id: string;                // Уникальный ID записи об отношениях
  userId: string;            // ID второго пользователя
  type: RelationshipType;    // Тип связи
  createdAt: string;         // Дата создания связи или заявки
}

//СЕРВЕРЫ, РОЛИ И УЧАСТНИКИ

export interface Role {
  id: string;                // Уникальный ID роли
  guildId: string;           // ID сервера, которому принадлежит роль
  name: string;              // Название роли
  color: string;             // HEX-цвет ника
  position: number;          // Порядок в иерархии (чем выше число, тем выше права)
  permissions: string;       // Битовая маска прав доступа
  hoist: boolean;            // Выделять ли участников с ролью отдельно в списке справа
  mentionable: boolean;      // Разрешено ли тегать роль через @роль
}

export interface GuildMember {
  userId: string;            // ID глобального пользователя (связь с User)
  guildId: string;           // ID сервера (связь с Guild)
  nickname?: string;         // Локальный никнейм только на этом сервере
  avatarUrl?: string;        // Локальная аватарка только на этом сервере
  roleIds: string[];         // Список ID ролей, выданных участнику на сервере
  joinedAt: string;          // Дата вступления на сервер
  muted?: boolean;           // Отключен ли микрофон сервером (Server Mute)
  deafened?: boolean;        // Отключен ли звук сервером (Server Deaf)
}

export interface Guild {
  id: string;                // Уникальный ID сервера
  name: string;              // Название сервера
  description?: string;      // Описание сервера
  iconUrl?: string;          // Ссылка на иконку сервера
  bannerUrl?: string;        // Ссылка на баннер вверху списка каналов
  ownerId: string;           // ID пользователя-владельца сервера
  roles: Role[];             // Список всех ролей сервера
  channels: Channel[];       // Список всех каналов и категорий сервера
  systemChannelId?: string;  // ID канала для системных уведомлений (вход новичков)
  createdAt: string;         // Дата создания сервера
}

//КАНАЛЫ

export type ChannelType =
  | "guild_text"             // Обычный текстовый канал на сервере
  | "guild_voice"            // Голосовой канал на сервере
  | "guild_category"         // Категория, группирующая каналы
  | "dm"                     // Личные сообщения 1-на-1
  | "group_dm";              // Групповой чат в личных сообщениях

export interface Channel {
  id: string;                // Уникальный ID канала
  type: ChannelType;         // Тип канала
  name?: string;             // Название канала (для DM берется имя собеседника)
  topic?: string;            // Описание/тема канала в верхней шапке
  guildId?: string;          // ID сервера (отсутствует у dm и group_dm)
  parentId?: string;         // ID категории, в которой лежит канал
  position?: number;         // Порядковый номер для сортировки в сайдбаре
  recipientIds?: string[];   // ID собеседников (используется только в dm и group_dm)
  ownerId?: string;          // ID создателя группового чата (group_dm)
  lastMessageId?: string;    // ID последнего сообщения (для сортировки ЛС и непрочитанных)
  nsfw?: boolean;            // Пометка канала 18+
  rateLimitPerUser?: number; // Задержка медленного режима в секундах (0 = выкл)
  createdAt: string;         // Дата создания канала
}

//СООБЩЕНИЯ, ВЛОЖЕНИЯ, РЕАКЦИИ И EMBEDS

export type MessageType =
  | "default"                // Обычное сообщение пользователя
  | "reply"                  // Ответ на другое сообщение
  | "user_join"              // Системное уведомление о входе на сервер
  | "channel_pinned_message";// Системное уведомление о закреплении сообщения

export interface Attachment {
  id: string;                // Уникальный ID вложения
  filename: string;          // Имя файла
  url: string;               // Прямая ссылка на скачивание/просмотр файла
  contentType: string;       // MIME-тип файла ("image/png", "video/mp4", "application/pdf")
  size: number;              // Размер файла в байтах
  width?: number;            // Ширина картинки/видео в пикселях (важно для виртуализации)
  height?: number;           // Высота картинки/видео в пикселях (чтобы не прыгал скролл)
}

export interface Emoji {
  id?: string;               // ID кастомного эмодзи (undefined для стандартных Unicode-эмодзи)
  name: string;              // Сам символ "🔥" или текстовое имя кастомного эмодзи
  animated?: boolean;        // Анимированный ли эмодзи (.gif)
}

export interface Reaction {
  emoji: Emoji;              // Объект эмодзи
  count: number;             // Общее количество пользователей, поставивших реакцию
  me: boolean;               // Поставил ли эту реакцию текущий пользователь
}

export interface EmbedField {
  name: string;              // Заголовок поля внутри карточки
  value: string;             // Текст поля внутри карточки
  inline?: boolean;          // Отображать ли поле в одну строку с соседними
}

export interface Embed {
  title?: string;            // Заголовок карточки (Embed)
  description?: string;      // Основной текст карточки
  url?: string;              // Ссылка при клике на заголовок
  color?: string;            // Цвет левой полоски карточки (HEX)
  fields?: EmbedField[];     // Дополнительные колонки/поля с текстом
  imageUrl?: string;         // Большое изображение внутри карточки
  thumbnailUrl?: string;     // Миниатюра справа вверху карточки
  footer?: {
    text: string;            // Текст в самом низу карточки
    iconUrl?: string;        // Маленькая иконка рядом с текстом футера
  };
}

export interface Message {
  id: string;                // Уникальный ID сообщения
  channelId: string;         // ID канала, куда отправлено сообщение
  authorId: string;          // ID автора сообщения (связь с User)
  type: MessageType;         // Тип сообщения (обычное, ответ, системное)
  content: string;           // Текстовое содержимое (может быть пустым при наличии файлов)
  attachments?: Attachment[];// Прикрепленные файлы, картинки, видео
  embeds?: Embed[];          // Карточки ссылок (OpenGraph) или ботов
  reactions?: Reaction[];    // Список реакций под сообщением
  mentionUserIds?: string[]; // Список ID упомянутых через @ пользователей
  mentionRoleIds?: string[]; // Список ID упомянутых ролей
  mentionEveryone?: boolean; // Был ли использован тег @everyone или @here
  referencedMessageId?: string; // ID исходного сообщения, если это ответ (Reply)
  pinned?: boolean;          // Закреплено ли сообщение в канале
  editedAt?: string;         // Дата последнего редактирования (если есть — пишем "(изменено)")
  createdAt: string;         // Дата отправки сообщения
}

//СОСТОЯНИЯ ПРОЧТЕНИЯ И АКТИВНОСТИ

export interface ReadState {
  channelId: string;         // ID канала
  lastReadMessageId: string; // ID последнего прочитанного пользователем сообщения
  mentionCount: number;      // Счетчик непрочитанных упоминаний (красный кружок с цифрой)
}

export interface TypingIndicator {
  channelId: string;         // ID канала, где сейчас печатают
  userId: string;            // ID пользователя, который печатает
  startedAt: number;         // Unix timestamp начала набора (чтобы скрывать через 5-10 сек)
}
