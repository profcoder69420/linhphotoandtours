import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { Vancouver } from './pages/Vancouver';
import { Calgary } from './pages/Calgary';
import { Gallery } from './pages/Gallery';
import { Stories } from './pages/Stories';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'tours/vancouver', Component: Vancouver },
      { path: 'tours/calgary', Component: Calgary },
      { path: 'gallery', Component: Gallery },
      { path: 'stories', Component: Stories },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
]);
