import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AttorneyAgreementPage() {
    return (
        <div className="container mx-auto p-4 md:p-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Avukat Kayıt Sözleşmesi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-foreground/90">
                    <p>
                        Bu platforma avukat olarak kaydolarak aşağıdaki şartları kabul etmiş sayılırsınız.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">1. Kayıt ve Doğrulama</h2>
                    <p>
                        Platforma yalnızca Türkiye Barolar Birliği'ne kayıtlı, mesleğini icra etme yetkisine sahip avukatlar kaydolabilir. Verdiğiniz bilgilerin (baro sicil numarası, iletişim bilgileri vb.) doğru ve güncel olduğunu taahhüt edersiniz. Bu bilgilerin yanlış veya yanıltıcı olmasından doğacak tüm hukuki ve cezai sorumluluk size aittir.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">2. Kayıt Ücreti</h2>
                    <p>
                        Platforma kayıt olmak için belirtilen kayıt ücretinin ödenmesi gerekmektedir. Bu ücret iade edilmez.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">3. Etik Kurallar ve Sorumluluk</h2>
                    <p>
                        Platform üzerinden iletişim kurduğunuz kullanıcılara karşı Avukatlık Meslek Kuralları'na ve ilgili tüm yasal düzenlemelere uymakla yükümlüsünüz. Kullanıcılarla aranızdaki iletişim ve olası avukat-müvekkil ilişkisi tamamen sizin sorumluluğunuzdadır. Platform, bu ilişkiden doğacak hiçbir anlaşmazlıkta taraf değildir.
                    </p>
                    <p className="text-muted-foreground text-sm pt-8">Son Güncelleme: [Tarih]</p>
                </CardContent>
            </Card>
        </div>
    );
}
