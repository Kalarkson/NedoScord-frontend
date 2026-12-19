import type {
  Channel,
  Guild,
  GuildMember,
  Message,
  Relationship,
  User,
} from "@/types/models";

export const CURRENT_USER_ID = "000000001";

export const USERS: User[] = [
  {
    id: "000000001",
    username: "nedo_dev",
    displayName: "Главный Разработчик",
    status: "online",
    customStatus: { text: "Пишу NedoScord на Next.js", emoji: "🚀" },
    bio: "Создаю свой Discord с виртуализацией и строгой типизацией.",
    createdAt: "2026-01-10T10:00:00Z",
  },
  {
    id: "000000002",
    username: "alex_pro",
    displayName: "Алексей",
    status: "dnd",
    customStatus: { text: "В рейде, не беспокоить", emoji: "⚔️" },
    bio: "Фронтенд и геймдев",
    createdAt: "2026-02-14T15:30:00Z",
  },
  {
    id: "000000003",
    username: "maria_design",
    displayName: "Мария",
    status: "idle",
    customStatus: { text: "Рисую макеты в Figma", emoji: "🎨" },
    createdAt: "2026-03-05T12:20:00Z",
  },
  {
    id: "000000004",
    username: "nedo_bot",
    displayName: "NedoBot",
    status: "online",
    isBot: true,
    bio: "Системный бот сервера",
    createdAt: "2026-01-01T00:00:00Z",
  },
];

export const RELATIONSHIPS: Relationship[] = [
  { id: "rel_1", userId: "000000002", type: "friend", createdAt: "2026-03-01T10:00:00Z" },
  { id: "rel_2", userId: "000000003", type: "friend", createdAt: "2026-03-10T14:00:00Z" },
];

export const SERVERS: Guild[] = [
  {
    id: "000000001",
    name: "сервер 1",
    description: "Основной тестовый сервер разработки NedoScord",
    ownerId: "000000001",
    systemChannelId: "000000001",
    createdAt: "2026-12-15T19:54:00Z",
    roles: [
      {
        id: "role_admin",
        guildId: "000000001",
        name: "Администратор",
        color: "#ef4444",
        position: 10,
        permissions: "8",
        hoist: true,
        mentionable: true,
      },
      {
        id: "role_dev",
        guildId: "000000001",
        name: "Разработчик",
        color: "#3b82f6",
        position: 5,
        permissions: "2048",
        hoist: true,
        mentionable: true,
      },
    ],
    channels: [
      {
        id: "cat_text",
        type: "guild_category",
        guildId: "000000001",
        name: "Текстовые каналы",
        position: 0,
        createdAt: "2026-12-15T19:54:00Z",
      },
      {
        id: "000000001",
        type: "guild_text",
        guildId: "000000001",
        parentId: "cat_text",
        name: "канал 1",
        topic: "Главный чат для обсуждения проекта",
        position: 0,
        rateLimitPerUser: 0,
        createdAt: "2026-12-15T19:54:00Z",
      },
      {
        id: "000000002",
        type: "guild_text",
        guildId: "000000001",
        parentId: "cat_text",
        name: "канал 2",
        topic: "Тестирование багов и новых фич",
        position: 1,
        createdAt: "2026-12-15T19:54:00Z",
      },
      {
        id: "000000003",
        type: "guild_voice",
        guildId: "000000001",
        parentId: "cat_text",
        name: "Голосовой чат",
        position: 2,
        createdAt: "2026-12-15T19:54:00Z",
      },
    ],
  },
  {
    id: "000000002",
    name: "сервер 2",
    description: "Второй сервер для проверки переключений",
    ownerId: "000000002",
    createdAt: "2026-12-16T10:00:00Z",
    roles: [],
    channels: [
      {
        id: "000000004",
        type: "guild_text",
        guildId: "000000002",
        name: "общий",
        topic: "Общение без границ",
        position: 0,
        createdAt: "2026-12-16T10:00:00Z",
      },
      {
        id: "000000005",
        type: "guild_text",
        guildId: "000000002",
        name: "флудилка",
        position: 1,
        createdAt: "2026-12-16T10:00:00Z",
      },
    ],
  },
  {
    id: "000000003",
    name: "сервер 3",
    ownerId: "000000001",
    createdAt: "2026-12-17T12:00:00Z",
    roles: [],
    channels: [],
  },
];

export const GUILD_MEMBERS: GuildMember[] = [
  {
    userId: "000000001",
    guildId: "000000001",
    nickname: "Создатель",
    roleIds: ["role_admin", "role_dev"],
    joinedAt: "2026-12-15T19:54:00Z",
  },
  {
    userId: "000000002",
    guildId: "000000001",
    roleIds: ["role_dev"],
    joinedAt: "2026-12-15T20:10:00Z",
  },
];

export const DIRECT_CHANNELS: Channel[] = [
  {
    id: "dm_001",
    type: "dm",
    name: "Алексей",
    recipientIds: ["000000002"],
    lastMessageId: "msg_dm_2",
    createdAt: "2026-12-15T18:00:00Z",
  },
  {
    id: "dm_002",
    type: "dm",
    name: "Мария",
    recipientIds: ["000000003"],
    lastMessageId: "msg_dm_3",
    createdAt: "2026-12-16T11:00:00Z",
  },
];

export const MESSAGES: Message[] = [
  {
    id: "msg_001",
    channelId: "000000001",
    authorId: "000000004",
    type: "default",
    content: "Добро пожаловать на **сервер 1**!",
    pinned: true,
    embeds: [
      {
        title: "Правила и информация",
        description: "Используйте виртуализированный чат для тестирования сообщений.",
        color: "#3b82f6",
        fields: [
          { name: "Стек", value: "Next.js 16 + Tailwind CSS", inline: true },
          { name: "Статус", value: "В разработке", inline: true },
        ],
        footer: { text: "NedoBot System" },
      },
    ],
    createdAt: "19.12.2026, 03:10",
  },
  {
    id: "msg_002",
    channelId: "000000001",
    authorId: "000000002",
    type: "default",
    content: "Привет! Как продвигается виртуализация списка сообщений?",
    reactions: [
      { emoji: { name: "🔥" }, count: 2, me: true },
      { emoji: { name: "👍" }, count: 1, me: false },
    ],
    createdAt: "19.12.2026, 03:15",
  },
  {
    id: "msg_003",
    channelId: "000000001",
    authorId: "000000001",
    type: "reply",
    referencedMessageId: "msg_002",
    content: "Всё летает! Подключил @tanstack/react-virtual с инверсией скролла.",
    createdAt: "19.12.2026, 03:16",
  },
  {
    id: "msg_004",
    channelId: "000000001",
    authorId: "000000001",
    type: "default",
    content: "Вот второе сообщение подряд от меня — оно должно сгруппироваться без повтора аватарки!",
    editedAt: "19.12.2026, 03:17",
    createdAt: "19.12.2026, 03:16",
  },
  {
    id: "msg_005",
    channelId: "000000002",
    authorId: "000000003",
    type: "default",
    content: "Тестовое сообщение во втором канале.",
    createdAt: "19.12.2026, 03:20",
  },
  {
    id: "msg_dm_1",
    channelId: "dm_001",
    authorId: "000000002",
    type: "default",
    content: "Здарова! Зацени новую архитектуру типов.",
    createdAt: "19.12.2026, 02:40",
  },
  {
    id: "msg_dm_2",
    channelId: "dm_001",
    authorId: "000000001",
    type: "default",
    content: "Уже подключил в api.ts, всё работает чётко!",
    createdAt: "19.12.2026, 02:42",
  },
  {
    id: "msg_dm_3",
    channelId: "dm_002",
    authorId: "000000003",
    type: "default",
    content: "Привет! Скину скоро иконки для серверов.",
    createdAt: "19.12.2026, 03:00",
  },
];

export async function getCurrentUser(): Promise<User> {
  return USERS.find((u) => u.id === CURRENT_USER_ID)!;
}

export async function getUsersMap(): Promise<Record<string, User>> {
  return Object.fromEntries(USERS.map((u) => [u.id, u]));
}

export async function getServersList(): Promise<Pick<Guild, "id" | "name" | "iconUrl">[]> {
  return SERVERS.map(({ id, name, iconUrl }) => ({ id, name, iconUrl }));
}

export async function getServerAndChannels(serverId: string): Promise<Guild | null> {
  return SERVERS.find((s) => s.id === serverId) ?? null;
}

export async function getDirectMessages(): Promise<
  { id: string; userName: string; user?: User }[]
> {
  return DIRECT_CHANNELS.map((dm) => {
    const recipientId = dm.recipientIds?.[0];
    const user = USERS.find((u) => u.id === recipientId);
    return {
      id: dm.id,
      userName: dm.name || user?.displayName || user?.username || "Неизвестный",
      user,
    };
  });
}

export async function getChannelMessages(
  serverId: string,
  channelId: string
): Promise<Message[]> {
  return MESSAGES.filter((m) => m.channelId === channelId);
}
