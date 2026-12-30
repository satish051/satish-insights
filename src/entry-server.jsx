import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { RenderEngineProvider } from './context/RenderEngineContext.jsx';

export { pages, notFoundPage, SITE_URL } from './data/pages.js';

// Used only by the build, to turn each page into HTML
export const render = (url) => renderToString(
  <React.StrictMode>
    <RenderEngineProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </RenderEngineProvider>
  </React.StrictMode>
);
