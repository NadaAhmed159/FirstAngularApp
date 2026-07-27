import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { NotFound } from './components/not-found/not-found';
import { Tv } from './components/gallary/components/tv/tv';
import { Mobile } from './components/gallary/components/mobile/mobile';
import { Playstation } from './components/gallary/components/playstation/playstation';
import { Gallary } from './components/gallary/gallary';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full', title: 'Home' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'about', component: About, title: 'About' },
  { path: 'contact', component: Contact, title: 'Contact' },
  {
    path: 'gallary',
    component: Gallary,
    title: 'gallary',
    children: [
      { path: '', redirectTo: 'tv', pathMatch: 'full' },
      { path: 'tv', component: Tv },
      { path: 'mobile', component: Mobile },
      { path: 'playstation', component: Playstation },
    ],
  },
  { path: '**', component: NotFound, title: 'Not Found 404' },
];
