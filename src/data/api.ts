export const SERVERS = [
  {
    id: "000000001",
    name: "сервер 1",
    channels: [
      { id: "000000001", name: "канал 1" },
      { id: "000000002", name: "канал 2" },
      { id: "000000003", name: "канал 3" },
    ],
  },
  {
    id: "000000002",
    name: "сервер 2",
    channels: [
      { id: "000000004", name: "2345432" },
      { id: "000000005", name: "23453244" },
    ],
  },
  {
    id: "000000003",
    name: "сервер 3",
    channels: [
      { id: "000000006", name: "345" },
    ],
  },
];

export const MESSAGES = [
  {
    serverId: "000000001",
    channels: [
      {
        channelId: "000000001",
        messages: [
          { id: "000000001", text: "Сооб567а65567а 1" },
          { id: "000000002", text: "В76557" },
        ],
      },
      {
        channelId: "000000002",
        messages: [
          { id: "000000001", text: "3454531" },
        ],
      },
    ],
  },
  {
    serverId: "000000002",
    channels: [
      {
        channelId: "000000004",
        messages: [
          { id: "000000001", text: "123!" },
        ],
      },
    ],
  },
];

export const DIRECT_MESSAGES = [
  {
    userId: "000000001",
    userName: "1",
    messages: [
      { id: "000000001", text: "Привет от пользователя 1!" },
      { id: "000000002", text: "Как дела?" },
    ],
  },
  {
    userId: "000000002",
    userName: "ё",
    messages: [
      { id: "000000001", text: "Сообщение от пользователя ё" },
    ],
  },
];

export async function getServersList() {
  return SERVERS.map((server) => ({
    id: server.id,
    name: server.name,
  }));
}

export async function getServerAndChannels(serverId: string) {
  return SERVERS.find((s) => s.id === serverId) ?? null;
}

export async function getDirectMessages() {
  return DIRECT_MESSAGES.map((dm) => ({
    id: dm.userId,
    userName: dm.userName,
  }));
}

export async function getChannelMessages(serverId: string, channelId: string) {
  if (serverId === "@me") {
    const dm = DIRECT_MESSAGES.find((d) => d.userId === channelId);
    return dm?.messages ?? [];
  }

  const server = MESSAGES.find((s) => s.serverId === serverId);
  const channel = server?.channels.find((c) => c.channelId === channelId);
  return channel?.messages ?? [];
}