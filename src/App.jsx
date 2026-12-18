import Home from './pages/Home';

/**
 * Route table structured for growth:
 * Add future pages (About, Projects, ProjectDetail, NriCorner, Careers, Blog, Contact)
 * by creating the page component and swapping its element here.
 */
export const routes = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <Home /> },
  { path: '/projects', element: <Home /> },
  { path: '/projects/:slug', element: <Home /> },
  { path: '/nri-corner', element: <Home /> },
  { path: '/careers', element: <Home /> },
  { path: '/blog', element: <Home /> },
  { path: '/contact', element: <Home /> },
  { path: '*', element: <Home /> },
];
