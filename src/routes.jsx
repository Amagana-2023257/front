import React from 'react';
import StartPage from './pages/startPage/StartPage';
import AuthPage from './pages/auth/AuthPage';
import CommunityPage from './pages/community/CommunityPage';
import CreateCommunity from '../src/components/community/CreateCommunity';
import ThreadPage from './pages/thread/ThreadPage';
import ProfilePage from './pages/profile/ProfilePage';
import UserPage from './pages/user/UserPage';
import ApoyoPage from './pages/apoyoPage/ApoyoPage';
import SlideshowPage from './pages/slideshow/SlideshowPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { NotFoundPage } from './pages/notFound/NotFoundPage';
import { ProtectedRoute } from './components/routes/ProtectedRoute';

export const routes = [
  { path: '/', element: <StartPage /> },
  { path: '/auth/*', element: <AuthPage /> },
  { path: '/community/:communityId', element: <CommunityPage /> },
    { path: '/community/create-community', element: <CreateCommunity /> },
  { path: '/thread/:threadId', element: <ThreadPage /> },
  { path: '/profile', element:
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
  },
  { path: '/user/:userId', element:
      <ProtectedRoute>
        <UserPage />
      </ProtectedRoute>
  },
  { path: '/dashboard/*', element:
      <ProtectedRoute>
        <DashboardPage/>
      </ProtectedRoute>
  },
  { path: '*', element: <NotFoundPage /> },
  { path: '/apoyo', element:
    <ProtectedRoute>
      <ApoyoPage/>
    </ProtectedRoute>
},{
    path: '/slideshow',
    element: (
      <ProtectedRoute>
        <SlideshowPage />
      </ProtectedRoute>
    ),
  }
];
