import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'noticia/:id', renderMode: RenderMode.Server },
  { path: 'categoria/:categoryId', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Server },
];
