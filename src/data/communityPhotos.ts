
export interface CommunityPhoto {
  id: string;
  routeFolder: string;
  image: string;
  author: string;
  date: string;
}

const imageFiles = import.meta.glob(
  '../assets/images/community/**/*.{jpeg,jpg,png,webp}',
  {
    eager: true,
    import: 'default'
  }
) as Record<string, string>;

const routeFolders = [
  'cascada-3h',
  'cascada-el-aleman',
  'laguna-negra',
  'nevado-santa-isabel',
  'pico-de-loro'
];

const demoAuthors = [
  'María G.',
  'Andrés R.',
  'Laura P.',
  'Daniel M.'
];

const demoDates = [
  '18 nov. 2026',
  '20 nov. 2026',
  '23 nov. 2026',
  '25 nov. 2026'
];

export const communityPhotos: CommunityPhoto[] =
  routeFolders.flatMap((folder) => {
    const folderImages = Object.entries(imageFiles)
      .filter(([path]) => path.includes(`/community/${folder}/`))
      .sort(([a], [b]) => a.localeCompare(b));

    return folderImages.map(([path, image], index) => ({
      id: `${folder}-${index + 1}`,
      routeFolder: folder,
      image,
      author: demoAuthors[index % demoAuthors.length],
      date: demoDates[index % demoDates.length]
    }));
  });

export const getRouteCommunityPhotos = (
  folder: string
): CommunityPhoto[] => {
  return communityPhotos.filter(
    (photo) => photo.routeFolder === folder
  );
};
