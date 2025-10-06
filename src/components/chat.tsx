'use client';

import { useState, useRef, useEffect } from 'react';
import { CornerDownLeft, Paperclip, Mic, Image as ImageIcon, Bot, User, Gavel } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { getChatbotResponse } from '@/app/actions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { SidebarTrigger } from './ui/sidebar';
import { useChat } from '@/context/chat-context';

export default function Chat() {
  const { activeChat, addMessage, isLoading, setIsLoading } = useChat();
  const [input, setInput] = useState('');
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [activeChat?.messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessageContent = input;
    setInput('');
    addMessage({ role: 'user', content: userMessageContent });
    setIsLoading(true);

    try {
      const chatHistory = activeChat?.messages.map(({ role, content }) => ({ role, content })) || [];
      
      const response = await getChatbotResponse({
        userMessage: userMessageContent,
        chatHistory: chatHistory,
      });

      addMessage({
        role: 'assistant',
        content: response.chatbotResponse,
        offerAttorneyContact: response.offerAttorneyContact,
      });
    } catch (error) {
      console.error('Error getting chatbot response:', error);
      toast({
        variant: "destructive",
        title: "Hata",
        description: "Yapay zeka ile iletişim kurulamadı. Lütfen tekrar deneyin.",
      });
      // Logic to remove the user message on error can be handled in the context
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!activeChat) {
    return (
        <div className="flex flex-col h-full bg-card md:rounded-lg shadow-sm items-center justify-center text-center">
             <div className="flex items-center p-2 border-b md:hidden absolute top-0 w-full">
                <SidebarTrigger />
                <h1 className="font-headline text-lg font-semibold mx-auto">Avukata Sor</h1>
            </div>
            <Gavel className="h-16 w-16 text-primary mb-4" />
            <h2 className="text-2xl font-headline font-semibold text-foreground">Yeni bir sohbet başlatın</h2>
            <p className="text-muted-foreground">Yapay zeka asistanımızla hukuki konularda sohbet edin.</p>
        </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-card md:rounded-lg shadow-sm">
      <div className="flex items-center p-2 border-b md:hidden">
        <SidebarTrigger />
        <h1 className="font-headline text-lg font-semibold mx-auto">Avukata Sor</h1>
      </div>
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 md:p-6 space-y-6">
          {activeChat.messages.map((message, index) => (
            <div
              key={index}
              className={cn('flex items-end gap-3', {
                'justify-end': message.role === 'user',
              })}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5"/></AvatarFallback>
                </Avatar>
              )}
              <div className={cn("max-w-[85%]", { "order-last": message.role === 'user' })}>
                <Card
                  className={cn('rounded-2xl p-3 text-sm shadow-sm', {
                    'bg-primary text-primary-foreground rounded-br-none': message.role === 'user',
                    'bg-muted rounded-bl-none': message.role === 'assistant',
                  })}
                >
                  <CardContent className="p-0">
                    <p className="leading-relaxed">{message.content}</p>
                    {message.offerAttorneyContact && (
                        <div className="mt-4 bg-background/50 p-3 rounded-lg">
                            <p className="mb-2 text-sm font-medium text-foreground">Bu konuda uzman avukatlara ulaşmak ister misiniz?</p>
                            <p className="text-xs text-muted-foreground mb-3">Yapay zeka öneride bulunmaz, seçim size aittir.</p>
                            <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                <Link href="/attorneys">Avukat Dizini'ni Görüntüle</Link>
                            </Button>
                        </div>
                    )}
                  </CardContent>
                </Card>
              </div>
               {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5"/></AvatarFallback>
              </Avatar>
              <div>
                <Card className="rounded-2xl rounded-bl-none p-3 text-sm bg-muted">
                    <CardContent className="p-0 flex items-center gap-2">
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-0"></span>
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-150"></span>
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-300"></span>
                    </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-background/50 border-t">
        <form onSubmit={handleSendMessage} className="relative">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Mesajınızı yazın..."
            className="pr-20 min-h-[40px] resize-none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(e);
              }
            }}
            disabled={isLoading}
            rows={1}
          />
          <div className="absolute top-1/2 -translate-y-1/2 right-3 flex items-center gap-1">
             <Button type="button" size="icon" variant="ghost" disabled>
                <Paperclip className="h-5 w-5" />
             </Button>
            <Button type="submit" size="icon" variant="ghost" disabled={isLoading || !input.trim()}>
              <CornerDownLeft className="h-5 w-5" />
            </Button>
          </div>
        </form>
        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-2">
            <Button type="button" size="xs" variant="outline" disabled>
              <ImageIcon className="h-4 w-4 mr-1.5" /> Resim
            </Button>
            <Button type="button" size="xs" variant="outline" disabled>
              <Mic className="h-4 w-4 mr-1.5" /> Ses
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            LegalEase AI, yasal tavsiye yerine geçmez.
          </p>
        </div>
      </div>
    </div>
  );
}
