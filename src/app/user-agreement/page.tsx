import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UserAgreementPage() {
    return (
        <div className="container mx-auto p-4 md:p-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">Kullanıcı Sözleşmesi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-foreground/90">
                    <p>
                        Bu web sitesini ve mobil uygulamayı ("Hizmet") kullanmadan önce lütfen bu Kullanıcı Sözleşmesi'ni ("Sözleşme") dikkatlice okuyun.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">1. Sözleşmenin Kabulü</h2>
                    <p>
                        Hizmete erişerek veya hizmeti kullanarak, bu Sözleşme'nin bağlayıcılığını kabul etmiş olursunuz. Bu Sözleşme'nin herhangi bir bölümünü kabul etmiyorsanız, Hizmete erişemezsiniz.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">2. Hizmetin Niteliği</h2>
                    <p>
                        Bu hizmet, yapay zeka tabanlı bir sohbet botu aracılığıyla yalnızca genel bilgilendirme ve ön danışmanlık amaçlıdır. Sağlanan bilgiler yasal tavsiye niteliği taşımaz ve avukat-müvekkil ilişkisi kurmaz. Özel hukuki durumunuz için mutlaka yetkili bir avukata danışmalısınız.
                    </p>
                    <h2 className="font-headline text-xl font-semibold pt-4">3. Sorumluluğun Reddi</h2>
                    <p>
                        Yapay zeka tarafından sağlanan bilgilerin doğruluğu, eksiksizliği veya güncelliği konusunda hiçbir garanti verilmemektedir. Bu bilgilere dayanarak alacağınız kararlardan doğacak sonuçlardan hizmet sağlayıcı sorumlu tutulamaz.
                    </p>
                     <h2 className="font-headline text-xl font-semibold pt-4">4. Değişiklikler</h2>
                    <p>
                        Kendi takdirimize bağlı olarak, bu Sözleşme'yi herhangi bir zamanda değiştirme veya yenileme hakkımızı saklı tutarız. Değişiklikler bu sayfada yayınlandıktan sonra yürürlüğe girer.
                    </p>
                    <p className="text-muted-foreground text-sm pt-8">Son Güncelleme: [Tarih]</p>
                </CardContent>
            </Card>
        </div>
    );
}
