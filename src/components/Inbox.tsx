import React from 'react';
import { Send, MapPin, ShieldAlert, Sparkles, MessageSquare, Flame } from 'lucide-react';
import { Message } from '../types';

interface InboxProps {
  currentUserId: string;
}

export default function Inbox({ currentUserId }: InboxProps) {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [typedMessage, setTypedMessage] = React.useState('');
  const [selectedChatId, setSelectedChatId] = React.useState<string>('chat_marcus_fuji');

  // Load message logs from server
  const fetchMessages = () => {
    fetch('/api/chats')
      .then(res => res.json())
      .then(data => {
        setMessages(data);
      })
      .catch(err => console.error(err));
  };

  React.useEffect(() => {
    fetchMessages();
    const timer = setInterval(fetchMessages, 4000); // Polling every 4s for realistic trade interaction
    return () => clearInterval(timer);
  }, []);

  // Filter messages belonging to the active thread
  const activeMessages = messages.filter(m => m.chatId === selectedChatId);

  // Group unique threads
  const uniqueThreads = Array.from(new Set(messages.map(m => m.chatId))).map(cId => {
    return messages.find(m => m.chatId === cId)!;
  });

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    // Determine values of recipient
    const activeSample = uniqueThreads.find(u => u.chatId === selectedChatId);
    const recipientId = activeSample 
      ? (activeSample.senderId === currentUserId ? activeSample.recipientId : activeSample.senderId)
      : 'usr_marcus';

    const listingTitle = activeSample?.listingTitle || 'Fujifilm Camera';
    const listingId = activeSample?.listingId || 'lst_fuji';

    try {
      const response = await fetch('/api/chats/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId,
          text: typedMessage,
          listingTitle,
          listingId
        })
      });
      if (response.ok) {
        setTypedMessage('');
        fetchMessages(); // refresh logs
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-[#FCFAF7] rounded-[24px] border-2 border-[#064E3B] shadow-[6px_6px_0px_0px_rgba(6,78,59,1)] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[600px] max-h-[750px]">
      
      {/* LEFT COLUMN: Active Chats List */}
      <div className="md:col-span-4 border-r-2 border-[#064E3B]/20 flex flex-col">
        <div className="p-4 border-b-2 border-[#064E3B]/20 bg-[#FAF9F6]">
          <h3 className="font-serif italic font-bold text-base text-[#064E3B] flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#064E3B]" />
            Circular Chats
          </h3>
          <p className="text-[10px] text-stone-500 font-sans mt-0.5">Coordinate swaps, drop-offs, and logistics</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-stone-200/55">
          {uniqueThreads.length === 0 ? (
            <div className="p-8 text-center text-stone-400 text-xs italic">
              No active conversations. Click "Request Swap" or "Buy" on any listing to begin circular coordination logs.
            </div>
          ) : (
            uniqueThreads.map((thread) => {
              const isSelected = thread.chatId === selectedChatId;
              return (
                <div
                  key={thread.chatId}
                  onClick={() => setSelectedChatId(thread.chatId)}
                  className={`p-4 cursor-pointer transition-colors flex items-center gap-3 ${
                    isSelected ? 'bg-[#064E3B]/10 border-l-4 border-[#064E3B]' : 'hover:bg-[#FAF9F6]/50'
                  }`}
                >
                  <img
                    src={thread.senderId === currentUserId ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' : thread.senderAvatar}
                    alt={thread.senderName}
                    className="w-10 h-10 rounded-full object-cover border border-[#064E3B]/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h4 className="font-sans font-bold text-xs text-stone-800 truncate">
                        {thread.senderId === currentUserId ? 'Recipient Swapper' : thread.senderName}
                      </h4>
                      <span className="text-[9px] text-stone-450 font-sans">
                        {new Date(thread.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-stone-500 truncate mt-1 font-medium">
                      {thread.text}
                    </p>
                    {thread.listingTitle && (
                      <span className="inline-block text-[9px] font-sans font-bold text-[#064E3B] bg-[#FAF9F6] border border-[#064E3B]/10 px-2 py-0.5 rounded mt-1.5 truncate max-w-full">
                        Listing: {thread.listingTitle}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Active Thread Chat area */}
      <div className="md:col-span-8 flex flex-col justify-between bg-[#EAE6DF]/15">
        {selectedChatId ? (
          <>
            {/* Header info */}
            <div className="p-4 bg-[#FCFAF7] border-b-2 border-[#064E3B]/20 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-emerald-700 rounded-full animate-pulse"></span>
                <div>
                  <h4 className="font-sans font-bold text-xs text-stone-900">
                    Stewardship coordination loop
                  </h4>
                  <span className="text-[9.5px] text-stone-400 font-sans font-medium">Verified safe escrow and handoff zone active</span>
                </div>
              </div>

              {/* Coordinate Safe Zone Button */}
              <button
                onClick={() => alert('Green Handoff Escrow Activated! Meeting locked at: Green Lake Community Safe Exchange, Spot B. Bring verification tags!')}
                className="bg-[#064E3B]/10 hover:bg-[#064E3B]/20 border border-[#064E3B]/30 text-[#064E3B] font-bold text-[10px] px-3.5 py-1.5 rounded-full flex items-center gap-1 transition-all cursor-pointer"
              >
                <MapPin className="w-3 h-3 text-[#064E3B]" />
                Spot Safe Exchange Area
              </button>
            </div>

            {/* Message Body screen */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 min-h-[400px]">
              {activeMessages.map((msg) => {
                const isMe = msg.senderId === currentUserId;
                return (
                  <div key={msg.id} className={`flex gap-3 max-w-md ${isMe ? 'ml-auto flex-row-reverse' : ''}`}>
                    {!isMe && (
                      <img src={msg.senderAvatar} alt="Partner" className="w-8 h-8 rounded-full object-cover border border-[#064E3B]/10" />
                    )}
                    <div className="space-y-1">
                      <div className={`p-4 rounded-2xl text-xs leading-relaxed font-medium shadow-[2px_2px_0px_0px_rgba(6,78,59,0.05)] ${
                        isMe ? 'bg-[#064E3B] text-[#FAF9F6] rounded-br-none' : 'bg-[#FCFAF7] text-stone-850 rounded-bl-none border-2 border-[#064E3B]/10'
                      }`}>
                        {msg.text}
                      </div>
                      <span className={`block text-[9px] text-stone-400 font-mono ${isMe ? 'text-right' : ''}`}>
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message composer form footer */}
            <form onSubmit={handleSendMessage} className="p-4 bg-[#FCFAF7] border-t-2 border-[#064E3B]/20 flex gap-2">
              <input
                type="text"
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                placeholder="Compose secure trade message..."
                className="w-full bg-[#FAF9F6] border-2 border-[#064E3B]/20 rounded-xl px-4 py-3 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#064E3B] focus:border-[#064E3B]"
              />
              <button
                type="submit"
                className="bg-[#064E3B] hover:bg-[#043327] text-white p-3 rounded-xl transition-all shadow-sm flex-shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-stone-400 text-xs italic">
            Select a swapper conversation from the list to begin secure local coordination.
          </div>
        )}
      </div>

    </div>
  );
}
