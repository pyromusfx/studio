'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  offerAttorneyContact?: boolean;
};

type Chat = {
  id: string;
  title: string;
  messages: Message[];
};

type ChatContextType = {
  chatHistory: Chat[];
  activeChatId: string | null;
  activeChat: Chat | undefined;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  addMessage: (message: Message) => void;
  createNewChat: () => void;
  setActiveChatId: (id: string | null) => void;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [chatHistory, setChatHistory] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedHistory = localStorage.getItem('chatHistory');
    const storedActiveId = localStorage.getItem('activeChatId');
    if (storedHistory) {
      setChatHistory(JSON.parse(storedHistory));
    }
    if (storedActiveId) {
      setActiveChatId(JSON.parse(storedActiveId));
    } else {
      createNewChat();
    }
  }, []);

  useEffect(() => {
    if (chatHistory.length > 0) {
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
    if (activeChatId) {
        localStorage.setItem('activeChatId', JSON.stringify(activeChatId));
    }
  }, [chatHistory, activeChatId]);

  const createNewChat = () => {
    const newChat: Chat = {
      id: uuidv4(),
      title: 'Yeni Sohbet',
      messages: [
        {
          role: 'assistant',
          content: 'Merhaba! Ben LegalEase AI. Avukatlık, adliye ve mahkeme konularında size nasıl yardımcı olabilirim?',
        },
      ],
    };
    setChatHistory(prev => [...prev, newChat]);
    setActiveChatId(newChat.id);
  };

  const addMessage = (message: Message) => {
    setChatHistory(prev =>
      prev.map(chat => {
        if (chat.id === activeChatId) {
          const newMessages = [...chat.messages, message];
          // Update title with the first user message if it's a new chat
          const userMessages = newMessages.filter(m => m.role === 'user');
          const newTitle = (chat.title === 'Yeni Sohbet' && userMessages.length > 0)
            ? userMessages[0].content.substring(0, 30) + '...'
            : chat.title;

          return { ...chat, messages: newMessages, title: newTitle };
        }
        return chat;
      })
    );
  };

  const activeChat = chatHistory.find(chat => chat.id === activeChatId);

  return (
    <ChatContext.Provider
      value={{
        chatHistory,
        activeChatId,
        activeChat,
        isLoading,
        setIsLoading,
        addMessage,
        createNewChat,
        setActiveChatId,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
