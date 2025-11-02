import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadChildren: () => import('./pages/home/home-module').then(m => m.HomeModule)
	},
	{
		path: 'noticia',
		loadChildren: () => import('./pages/detail/detail-module').then(m => m.DetailModule)
	},
  {
    path: 'categoria',
    loadChildren: () => import('./pages/category-feed/category-feed-module').then(m => m.CategoryFeedModule)
  },
	{
		path: '**',
		redirectTo: ''
	}
];
