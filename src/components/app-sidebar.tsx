'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gavel } from 'lucide-react';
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

const mockChatHistory = [
  { id: '1', title: 'Sohbet 1: Boşanma davası' },
  { id: '2', title: 'Sohbet 2: Kira sözleşmesi' },
  { id: '3', title: 'Sohbet 3: İşten çıkarılma' },
  { id: '4', title: 'Sohbet 4: Miras hukuku' },
  { id: '5', title: 'Sohbet 5: Tüketici hakları' },
  { id: '6', title: 'Sohbet 6: Vergi itirazı' },
  { id: '7', title: 'Sohbet 7: Telif hakkı ihlali' },
];

export default function AppSidebar() {
  const pathname = usePathname();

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
        <SidebarMenu className="p-2">
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/login') || pathname.startsWith('/register')}>
                <Link href="/login">Avukat Girişi</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>

        <SidebarSeparator />

        <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full px-2">
                <SidebarMenu className='py-2'>
                {mockChatHistory.map((chat) => (
                    <SidebarMenuItem key={chat.id}>
                        <SidebarMenuButton asChild isActive={pathname === `/chat/${chat.id}`} variant="ghost">
                            <Link href={`/`}>{chat.title}</Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </ScrollArea>
        </div>
      </SidebarContent>

      <SidebarSeparator />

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
