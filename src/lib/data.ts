import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Attorney = {
  id: string;
  name: string;
  specializations: string[];
  city: string;
  profilePictureId: string; // reference to placeholder image id
  bio: string;
};

export const attorneysData: Attorney[] = [
  {
    id: '1',
    name: 'Av. Dr. Elif Yılmaz',
    specializations: ['Ceza Hukuku', 'Bilişim Hukuku'],
    city: 'İstanbul',
    profilePictureId: 'attorney-1',
    bio: "İstanbul Barosu'na kayıtlı, ceza ve bilişim hukuku alanında 15 yıllık tecrübeye sahip uzman avukat.",
  },
  {
    id: '2',
    name: 'Av. Ahmet Çelik',
    specializations: ['Aile Hukuku', 'Miras Hukuku'],
    city: 'Ankara',
    profilePictureId: 'attorney-2',
    bio: "Ankara Barosu'na kayıtlı, aile ve miras hukuku davalarında müvekkillerine profesyonel destek sağlamaktadır.",
  },
  {
    id: '3',
    name: 'Av. Zeynep Kaya',
    specializations: ['İş Hukuku', 'Sosyal Güvenlik Hukuku'],
    city: 'İzmir',
    profilePictureId: 'attorney-3',
    bio: 'İşçi ve işveren uyuşmazlıkları, işe iade davaları ve sosyal güvenlik hukuku konularında uzmanlaşmıştır.',
  },
  {
    id: '4',
    name: 'Av. Mustafa Öztürk',
    specializations: ['Ticaret Hukuku', 'Şirketler Hukuku'],
    city: 'İstanbul',
    profilePictureId: 'attorney-4',
    bio: 'Yerli ve yabancı şirketlere hukuki danışmanlık hizmeti vermekte, ticari sözleşmeler konusunda uzmanlaşmıştır.',
  },
];

export const getAttorneysWithImages = () => {
    return attorneysData.map(attorney => {
        const profilePicture = PlaceHolderImages.find(p => p.id === attorney.profilePictureId);
        return {
            ...attorney,
            profilePicture: profilePicture ?? { id: 'default', imageUrl: 'https://picsum.photos/seed/default/200/200', imageHint: 'person avatar', description: 'Default avatar' },
        }
    });
}
