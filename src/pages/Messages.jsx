import React, { useState, useEffect } from 'react';
import {
  Search,
  Send,
  MoreVertical,
  Phone,
  Video,
  ArrowLeft,
  Paperclip,
  Smile,
  MessageCircle,
} from 'lucide-react';

const initialConversations = [
  {
    id: 1,
    name: 'Alice Johnson',
    avatar: 'A',
    lastMessage: 'Hey, are we still on for the meeting?',
    timestamp: '10:30 AM',
    messages: [
      { id: 1, sender: 'Alice', text: 'Hey, are we still on for the meeting?', time: '10:30 AM' },
      { id: 2, sender: 'Me', text: 'Yes, I’ll be there in 5 minutes.', time: '10:31 AM' },
      { id: 3, sender: 'Alice', text: 'Great, see you soon!', time: '10:32 AM' },
    ],
  },
  {
    id: 2,
    name: 'Bob Smith',
    avatar: 'B',
    lastMessage: 'Can you review the pull request?',
    timestamp: 'Yesterday',
    messages: [
      { id: 1, sender: 'Bob', text: 'Can you review the pull request?', time: '3:15 PM' },
      { id: 2, sender: 'Me', text: 'Sure, I’ll take a look now.', time: '3:20 PM' },
    ],
  },
  {
    id: 3,
    name: 'Carol White',
    avatar: 'C',
    lastMessage: 'Thanks for the help!',
    timestamp: '2 days ago',
    messages: [
      { id: 1, sender: 'Carol', text: 'Thanks for the help!', time: '11:00 AM' },
      { id: 2, sender: 'Me', text: 'You’re welcome!', time: '11:05 AM' },
    ],
  },
];

const Messages = () => {
  // If you have the notification context, use it:
  // const { addNotification } = useNotification();
  // For now we'll create a dummy function so the component works without it.
  const addNotification = (msg, type) => {
    console.log(`[${type}] ${msg}`);
    // Replace with your actual notification logic
  };

  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showList, setShowList] = useState(true);

  // Auto-select first conversation
  useEffect(() => {
    if (conversations.length > 0 && !selectedConversationId) {
      setSelectedConversationId(conversations[0].id);
    }
  }, [conversations, selectedConversationId]);

  const selectedConversation = conversations.find(
    (c) => c.id === selectedConversationId
  );

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    const newMsg = {
      id: Date.now(),
      sender: 'Me',
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMsg],
            lastMessage: newMsg.text,
            timestamp: newMsg.time,
          };
        }
        return conv;
      })
    );
    setNewMessage('');
    addNotification('Message sent!', 'success');
  };

  const handleSelectConversation = (id) => {
    setSelectedConversationId(id);
    if (window.innerWidth < 768) {
      setShowList(false);
    }
  };

  const handleBackToList = () => {
    setShowList(true);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden ml-[280px]">
      <div className="flex-1 overflow-hidden p-4 md:p-6">
        <div className="max-w-7xl mx-auto h-full">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight mb-4">
            Messages
          </h1>

          <div className="flex h-[calc(100vh-200px)] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Conversation List */}
            <div
              className={`${
                showList ? 'flex' : 'hidden'
              } md:flex md:w-1/3 lg:w-1/4 flex-col border-r border-gray-100`}
            >
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition ${
                      selectedConversationId === conv.id
                        ? 'bg-indigo-50 border-r-2 border-indigo-600'
                        : ''
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold flex-shrink-0">
                      {conv.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-800 truncate">
                          {conv.name}
                        </span>
                        <span className="text-xs text-gray-400 flex-shrink-0">
                          {conv.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">
                        {conv.lastMessage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat View */}
            <div
              className={`${
                !showList ? 'flex' : 'hidden'
              } md:flex md:flex-1 flex-col`}
            >
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                    <button
                      onClick={handleBackToList}
                      className="md:hidden p-1 hover:bg-gray-100 rounded-lg"
                    >
                      <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">
                      {selectedConversation.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">
                        {selectedConversation.name}
                      </h3>
                      <p className="text-xs text-green-500">Online</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Phone className="w-5 h-5 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Video className="w-5 h-5 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <MoreVertical className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {selectedConversation.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${
                          msg.sender === 'Me' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                            msg.sender === 'Me'
                              ? 'bg-indigo-600 text-white rounded-tr-none'
                              : 'bg-gray-100 text-gray-800 rounded-tl-none'
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                          <p
                            className={`text-xs mt-1 ${
                              msg.sender === 'Me'
                                ? 'text-indigo-200'
                                : 'text-gray-400'
                            }`}
                          >
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <form
                    onSubmit={handleSendMessage}
                    className="p-4 border-t border-gray-100 flex items-center gap-2"
                  >
                    <button type="button" className="p-2 hover:bg-gray-100 rounded-lg">
                      <Paperclip className="w-5 h-5 text-gray-500" />
                    </button>
                    <button type="button" className="p-2 hover:bg-gray-100 rounded-lg">
                      <Smile className="w-5 h-5 text-gray-500" />
                    </button>
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400">
                  Select a conversation to start messaging
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;