// Image de partage (LinkedIn et autres) de chaque article qui a une couverture : la même image,
// recadrée en 1200×630 et en JPEG, le format que les réseaux acceptent tous. Générée à la
// construction du site ; rien à produire à la main quand on ajoute un article.
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { join } from 'node:path';
import { getPosts } from '@/lib/blog';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = [...(await getPosts('fr')), ...(await getPosts('en'))];
  return posts.flatMap((p) => (p.data.cover ? [{ params: { id: p.id }, props: { cover: p.data.cover } }] : []));
};

export const GET: APIRoute = async ({ props }) => {
  const jpg = await sharp(join(process.cwd(), 'public', props.cover))
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 86 })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
