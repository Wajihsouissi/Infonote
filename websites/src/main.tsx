import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '../../beta/src/styles/design/colours.css';
import '../../beta/src/styles/design/density.css';
import '../../beta/src/styles/design/component-tokens.css';
import '../../beta/src/styles/design/editor-text.css';
import App from './App';
import './styles.css';
import './theme-tokens.css';
import './site-typography.css';
import './site-finishes.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
);
