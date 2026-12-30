import { createBrowserRouter, createHashRouter } from 'react-router-dom';
import { RouteTransitionLayout } from './RouteTransitionLayout';
import {
  AboutPage,
  ContactPage,
  ExperiencePage,
  HomePage,
  LazyPage,
  NotFoundPage,
  ProjectDetailPage,
  ProjectsPage,
} from '../components/ui/PageLoader';

declare const __PORTFOLIO_STANDALONE__: boolean;

const routes = [
  {
    element: <RouteTransitionLayout />,
    children: [
      { path: '/', element: <LazyPage><HomePage /></LazyPage> },
      { path: '/projects', element: <LazyPage><ProjectsPage /></LazyPage> },
      { path: '/projects/:slug', element: <LazyPage><ProjectDetailPage /></LazyPage> },
      { path: '/about', element: <LazyPage><AboutPage /></LazyPage> },
      { path: '/experience', element: <LazyPage><ExperiencePage /></LazyPage> },
      { path: '/contact', element: <LazyPage><ContactPage /></LazyPage> },
      { path: '*', element: <LazyPage><NotFoundPage /></LazyPage> },
    ],
  },
];

export const router = __PORTFOLIO_STANDALONE__
  ? createHashRouter(routes)
  : createBrowserRouter(routes);
