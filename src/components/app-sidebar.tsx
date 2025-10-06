'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gavel, PlusCircle } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useChat } from '@/context/chat-context';
import { Button } from './ui/button';

export default function AppSidebar() {
  const pathname = usePathname();
  const { chatHistory, createNewChat, setActiveChatId } = useChat();
  const reversedHistory = [...chatHistory].reverse();

  const handleNewChat = () => {
    createNewChat();
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Gavel className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-headline font-semibold">Avukata Sor</h1>
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-0 flex flex-col">
        <SidebarMenu className='p-2'>
            <SidebarMenuItem>
                <Button variant="ghost" className="w-full justify-start" onClick={handleNewChat}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Yeni Sohbet
                </Button>
            </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full px-2">
                <SidebarMenu className='py-2'>
                {reversedHistory.map((chat) => (
                    <SidebarMenuItem key={chat.id}>
                        <SidebarMenuButton 
                            asChild 
                            isActive={pathname === `/chat/${chat.id}`} 
                            variant="ghost"
                            onClick={() => setActiveChatId(chat.id)}
                            className="w-full justify-start text-left h-auto"
                        >
                            <Link href={`/`}>{chat.title}</Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </ScrollArea>
        </div>
        <SidebarSeparator />
        <SidebarMenu className="p-2">
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/login') || pathname.startsWith('/register')}>
                <Link href="/login">Avukat Girişi</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/user-agreement'} variant="ghost">
                <Link href="/user-agreement">Kullanıcı Sözleşmesi</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
