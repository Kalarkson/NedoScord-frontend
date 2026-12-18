export interface Message {
  id: string;
  text: string;
}

export function MessageList({ messages }: { messages: Message[] }) {
  return (
    <div className="flex-1 space-y-3 overflow-y-auto pr-2 pb-15">
      {messages.length === 0 ? (
        <p className="text-zinc-400">Сообщений пока нет. Напишите первым!</p>
      ) : (
        messages.map((msg) => (
          <div key={msg.id} className="bg-zinc-900/60 p-3 rounded-lg">
            <p className="text-zinc-100">{msg.text}</p>
          </div>
        ))
      )}
    </div>
  );
}
