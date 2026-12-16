// /press/<slug>.zip: all of a project's art, built from src/assets/projects/<slug>/.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { zip } from '../../lib/zip';
import { readPressFiles } from '../../lib/press';

export async function getStaticPaths() {
  const projects = await getCollection('projects', (p) => p.data.presskit);
  return projects.map((p) => ({ params: { slug: p.id } }));
}

export const GET: APIRoute = ({ params }) =>
  new Response(zip(readPressFiles(params.slug!)), {
    headers: { 'Content-Type': 'application/zip' },
  });
