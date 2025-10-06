'use client'

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

export default function RegisterPage() {
    return (
        <div className="flex items-center justify-center min-h-full p-4">
            <Card className="w-full max-w-2xl shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Avukat Kaydı</CardTitle>
                    <CardDescription>Aramıza katılmak ve potansiyel müvekkillerle tanışmak için bilgilerinizi doldurun.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Ad Soyad</Label>
                            <Input id="fullName" placeholder="Adınız Soyadınız" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="baroNo">Baro Kayıt Numarası</Label>
                            <Input id="baroNo" placeholder="12345" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="avukat@ornek.com" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">Telefon</Label>
                            <Input id="phone" type="tel" placeholder="+90 555 123 4567" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="city">Şehir</Label>
                            <Input id="city" placeholder="İstanbul" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="specialization">Uzmanlık Alanları</Label>
                            <Input id="specialization" placeholder="Ceza Hukuku, Aile Hukuku" required />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="address">Adres</Label>
                        <Textarea id="address" placeholder="Ofisinizin tam adresi" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="picture">Profil Fotoğrafı</Label>
                        <Input id="picture" type="file" />
                    </div>

                    <Separator />

                    <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">Kayıt Ücreti</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                            Platformumuza avukat olarak kaydolmak için bir defaya mahsus 1000 TL kayıt ücreti alınmaktadır. Ödeme sayfasına yönlendirileceksiniz.
                        </p>
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                           Ödeme Yap ve Kaydı Tamamla
                        </Button>
                    </div>

                    <div className="flex items-start space-x-3 pt-2">
                        <Checkbox id="terms" required className="mt-0.5" />
                        <div className="grid gap-1.5 leading-none">
                            <label htmlFor="terms" className="text-sm font-medium">
                                Kayıt sözleşmesini okudum ve kabul ediyorum.
                            </label>
                            <p className="text-sm text-muted-foreground">
                                <Link href="/attorney-agreement" className="underline hover:text-primary">
                                    Avukat Kayıt Sözleşmesi'ni okuyun.
                                </Link>
                            </p>
                        </div>
                    </div>
                </CardContent>
                 <CardFooter>
                    <div className="text-sm w-full text-center">
                        Zaten bir hesabınız var mı?{' '}
                        <Link href="/login" className="underline font-medium text-primary">
                            Giriş Yap
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
