import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { api } from './api.js'
import Layout from './components/Layout.jsx'
import { LoadingState } from './components/Ui.jsx'
import { Navigate, Route, Routes, useLocation } from './router.jsx'

import { sitePages } from './navigation.js'
import { legacyForumUrl } from './router-core.js'

const SitePage = lazy(() => import('./pages/SitePage.jsx'))
const AuthModal = lazy(() => import('./pages/AuthModal.jsx'))
const BookmarksPage = lazy(() => import('./pages/BookmarksPage.jsx'))
const ComposePage = lazy(() => import('./pages/ComposePage.jsx'))
const FeedPage = lazy(() => import('./pages/FeedPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const NotificationsPage = lazy(() => import('./pages/NotificationsPage.jsx'))
const PostPage = lazy(() => import('./pages/PostPage.jsx'))
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'))
const TagsPage = lazy(() => import('./pages/TagsPage.jsx'))

function ProtectedRoute({ user, ready, children }) {
  if (!ready) return null
  return user ? children : <Navigate to="/" replace />
}

export default function App() {
  const location = useLocation()
  const inForum = !sitePages.some(item => item.to === (location.pathname.replace(/\/$/, '') || '/'))
  const legacy = legacyForumUrl(location.pathname, location.search)
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [authMode, setAuthMode] = useState('')
  const [tags, setTags] = useState([])
  const [stats, setStats] = useState({})
  const [notifications, setNotifications] = useState([])

  const refreshNotifications = useCallback(async () => {
    if (!user) {
      setNotifications([])
      return
    }
    const data = await api('/notifications')
    setNotifications(data.notifications)
  }, [user])

  useEffect(() => {
    api('/auth/session').catch(() => ({ user: null })).then(session => {
      setUser(session.user)
      setReady(true)
    })
  }, [])

  useEffect(() => {
    if (!inForum) return
    Promise.all([
      api('/tags').catch(() => ({ tags: [] })),
      api('/stats').catch(() => ({})),
    ]).then(([tagData, statData]) => {
      setTags(tagData.tags)
      setStats(statData)
    })
  }, [inForum])

  useEffect(() => {
    refreshNotifications().catch(() => {})
  }, [refreshNotifications])

  const authenticated = (nextUser) => {
    setUser(nextUser)
    setAuthMode('')
  }

  const logout = async () => {
    await api('/auth/logout', { method: 'POST' }).catch(() => {})
    setUser(null)
    setNotifications([])
  }

  return (
    <>
      <Layout
        user={user}
        onOpenAuth={setAuthMode}
        onLogout={logout}
        tags={tags}
        stats={stats}
        notifications={notifications}
      >
        <Suspense fallback={<div className="page"><LoadingState /></div>}>
          <Routes>
            {sitePages.map(({ to }) => (
              <Route key={to} path={to} element={legacy ? <Navigate to={legacy} replace /> : <SitePage key={to} path={to} />} />
            ))}
            <Route path="/forum" element={<FeedPage user={user} onOpenAuth={setAuthMode} />} />
            <Route path="/p/:slug" element={<PostPage user={user} onOpenAuth={setAuthMode} />} />
            <Route path="/tags" element={<TagsPage tags={tags} />} />
            <Route path="/u/:username" element={<ProfilePage />} />
            <Route path="/new" element={<ComposePage user={user} onOpenAuth={setAuthMode} />} />
            <Route path="/notifications" element={(
              <ProtectedRoute user={user} ready={ready}>
                <NotificationsPage notifications={notifications} onRefresh={refreshNotifications} />
              </ProtectedRoute>
            )} />
            <Route path="/bookmarks" element={(
              <ProtectedRoute user={user} ready={ready}><BookmarksPage /></ProtectedRoute>
            )} />
            <Route path="/settings" element={(
              <ProtectedRoute user={user} ready={ready}>
                <SettingsPage user={user} onUserChange={setUser} />
              </ProtectedRoute>
            )} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
      {authMode && (
        <Suspense fallback={null}>
          <AuthModal
            mode={authMode}
            onClose={() => setAuthMode('')}
            onAuthenticated={authenticated}
          />
        </Suspense>
      )}
    </>
  )
}
