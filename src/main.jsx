import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App';
import './styles/index.css';

// No static route loaders are used; pre-seed empty manifest so client hydration
// never fails on CDN/Netlify if the manifest fetch is intercepted or delayed.
if (typeof window !== 'undefined' && !window.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__) {
  window.__VITE_REACT_SSG_STATIC_LOADER_MANIFEST__ = {};
}

export const createRoot = ViteReactSSG({ routes });
