import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
    // Mock data for a logged-in attorney
    const attorney = {
        name: 'Av. Dr. Elif Yılmaz',
        email: 'elif.yilmaz@example.com',
        phone: '+90 555 123 4567',
        city: 'İstanbul',
        address: 'Adalet Sarayı, Kat 5, Oda 21, İstanbul',
        specializations: ['Ceza Hukuku', 'Bilişim Hukuku'],
        baroNo: '12345',
        bio: "İstanbul Barosu'na kayıtlı, ceza ve bilişim hukuku alanında 15 yıllık tecrübeye sahip uzman avukat.",
        profilePicture: 'https://picsum.photos/seed/attorney1/200/200'
    };

    return (
        <div className="container mx-auto p-4 md:p-6">
            <Card className="w-full max-w-3xl mx-auto shadow-lg">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-headline">Profilim</CardTitle>
                            <CardDescription>Bilgilerinizi buradan görüntüleyebilir ve güncelleyebilirsiniz.</CardDescription>
                        </div>
                         <Button variant="outline" size="icon">
                            <Edit className="h-4 w-4"/>
                            <span className="sr-only">Profili Düzenle</span>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                        <Image 
                            src={attorney.profilePicture} 
                            alt={attorney.name} 
                            width={120} 
                            height={120} 
                            className="rounded-full border-4 border-primary/20" 
                            data-ai-hint="woman lawyer" 
                        />
                        <div className="space-y-1">
                            <h2 className="text-2xl font-bold font-headline">{attorney.name}</h2>
                            <p className="text-muted-foreground">{attorney.email}</p>
                            <p className="text-muted-foreground">{attorney.phone}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                            <div>
                                <h4 className="text-sm text-muted-foreground">Şehir</h4>
                                <p className="font-medium">{attorney.city}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-muted-foreground">Baro Kayıt No</h4>
                                <p className="font-medium">{attorney.baroNo}</p>
                            </div>
                        </div>
                         <div>
                            <h4 className="text-sm text-muted-foreground mb-2">Uzmanlık Alanları</h4>
                            <div className="flex flex-wrap gap-2">
                                {attorney.specializations.map((spec) => (
                                    <Badge key={spec} variant="secondary">{spec}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm text-muted-foreground">Adres</h4>
                            <p className="font-medium">{attorney.address}</p>
                        </div>
                         <div>
                            <h4 className="text-sm text-muted-foreground">Bio</h4>
                            <p className="text-sm text-foreground/80">{attorney.bio}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
