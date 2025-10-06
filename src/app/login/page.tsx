'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center h-full p-4">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">Avukat Girişi</CardTitle>
                    <CardDescription>Profilinize ve mesajlarınıza erişmek için giriş yapın.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="avukat@ornek.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Şifre</Label>
                        <Input id="password" type="password" required />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col items-stretch gap-4">
                    <Button asChild className="w-full">
                        <Link href="/profile">Giriş Yap</Link>
                    </Button>
                    <div className="text-center text-sm">
                        Hesabınız yok mu?{' '}
                        <Link href="/register" className="underline font-medium text-primary">
                            Kayıt Ol
                        </Link>
                    </div>
                    <div className="text-center text-sm mt-2">
                        <Link href="#" className="underline text-xs text-muted-foreground">
                            Şifremi unuttum
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
