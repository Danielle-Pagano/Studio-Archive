import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from './AppShell.jsx';
import { DashboardPage } from '../pages/DashboardPage.jsx';
import { ArtworkInventoryPage } from '../pages/ArtworkInventoryPage.jsx';
import { ArtworkDetailPage } from '../pages/ArtworkDetailPage.jsx';
import { ArtworkFormPage } from '../pages/ArtworkFormPage.jsx';
import { OpenCallFinderPage } from '../pages/OpenCallFinderPage.jsx';
import { ShowsPage } from '../pages/ShowsPage.jsx';
import { ShowFormPage } from '../pages/ShowFormPage.jsx';
import { ContactsPage } from '../pages/ContactsPage.jsx';
import { ContactFormPage } from '../pages/ContactFormPage.jsx';
import { RemindersPage } from '../pages/RemindersPage.jsx';
import { ReminderFormPage } from '../pages/ReminderFormPage.jsx';
import { EmailListPage } from '../pages/EmailListPage.jsx';
import { EmailSubscriberFormPage } from '../pages/EmailSubscriberFormPage.jsx';
import { PressKitPage } from '../pages/PressKitPage.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'artworks',
        element: <ArtworkInventoryPage />,
      },
      {
        path: 'artworks/new',
        element: <ArtworkFormPage />,
      },
      {
        path: 'artworks/:artworkId',
        element: <ArtworkDetailPage />,
      },
      {
        path: 'artworks/:artworkId/edit',
        element: <ArtworkFormPage />,
      },
      {
        path: 'open-calls',
        element: <OpenCallFinderPage />,
      },
      {
        path: 'shows',
        element: <ShowsPage />,
      },
      {
        path: 'shows/new',
        element: <ShowFormPage />,
      },
      {
        path: 'shows/:showId/edit',
        element: <ShowFormPage />,
      },
      {
        path: 'contacts',
        element: <ContactsPage />,
      },
      {
        path: 'contacts/new',
        element: <ContactFormPage />,
      },
      {
        path: 'contacts/:contactId/edit',
        element: <ContactFormPage />,
      },
      {
        path: 'reminders',
        element: <RemindersPage />,
      },
      {
        path: 'reminders/new',
        element: <ReminderFormPage />,
      },
      {
        path: 'email-list',
        element: <EmailListPage />,
      },
      {
        path: 'email-list/new',
        element: <EmailSubscriberFormPage />,
      },
      {
        path: 'press-kit',
        element: <PressKitPage />,
      },
    ],
  },
]);
