import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router.jsx';
import { ArtworksProvider } from './context/ArtworksContext.jsx';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ArtworksProvider>
      <RouterProvider router={router} />
    </ArtworksProvider>
  </React.StrictMode>,
);
