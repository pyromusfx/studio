import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAttorneysWithImages } from '@/lib/data';
import { Mail } from 'lucide-react';

export default function AttorneysPage() {
    const attorneys = getAttorneysWithImages();

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="text-3xl font-headline font-bold mb-2">Avukat Dizini</h1>
      <p className="text-muted-foreground mb-6">İhtiyaçlarınıza yönelik uzman bir avukat bulun.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {attorneys.map((attorney) => (
          <Card key={attorney.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-col items-center text-center">
              <Image
                src={attorney.profilePicture.imageUrl}
                alt={`Photo of ${attorney.name}`}
                width={100}
                height={100}
                className="rounded-full mb-4 border-4 border-muted"
                data-ai-hint={attorney.profilePicture.imageHint}
              />
              <CardTitle className="font-headline">{attorney.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{attorney.city}</p>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex flex-wrap justify-center gap-2">
                {attorney.specializations.map((spec) => (
                  <Badge key={spec} variant="secondary">{spec}</Badge>
                ))}
              </div>
              <p className="text-sm text-center text-foreground/80">{attorney.bio}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="default">
                <Mail className="mr-2 h-4 w-4" /> Mesaj Gönder
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
