import React, { useState, useEffect } from 'react';
import { Lock, Save, LogOut, CheckCircle, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import defaultHomeContent from '../../content/home/index.json';
import {
  isFirebaseConfigured,
  fetchSiteContent,
  signInFirebase,
  saveSiteContent,
} from '../lib/firebase';

export default function AdminPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem('cms_fb_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!token) return;
    loadContent();
  }, [token]);

  async function loadContent() {
    setLoading(true);
    setStatus(null);
    try {
      const remote = await fetchSiteContent('home');
      setContent(remote || defaultHomeContent);
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoggingIn(true);
    setStatus(null);
    try {
      const idToken = await signInFirebase(email.trim(), password);
      sessionStorage.setItem('cms_fb_token', idToken);
      setToken(idToken);
      setPassword('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('cms_fb_token');
    setToken('');
    setContent(null);
    setStatus(null);
  }

  function updateHeroField(field, value) {
    setContent((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: value,
      },
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await saveSiteContent('home', content, token);
      setStatus({
        type: 'success',
        message: 'Saved! Your changes are now live on 7delights.com.',
      });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  }

  if (!isFirebaseConfigured()) {
    return (
      <div className="min-h-screen bg-[#FEF9F5] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-[#EE3775] mx-auto" />
          <h1 className="text-xl font-bold text-[#111C33]">Firebase Not Configured</h1>
          <p className="text-sm text-gray-600">
            Add <code className="bg-gray-100 px-1.5 py-0.5 rounded">VITE_FIREBASE_API_KEY</code> and{' '}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded">VITE_FIREBASE_PROJECT_ID</code> to
            your <code className="bg-gray-100 px-1.5 py-0.5 rounded">.env</code> file and rebuild.
          </p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-[#FEF9F5] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#EE3775]/10 text-[#EE3775] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#111C33]">7Delights CMS</h1>
              <p className="text-sm text-gray-500">Sign in to edit website content</p>
            </div>
          </div>

          {status?.type === 'error' && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@7delights.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EE3775] text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EE3775] text-sm"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-2.5 px-4 rounded-lg bg-[#EE3775] hover:bg-[#d82c66] disabled:opacity-60 text-white font-semibold text-sm transition"
            >
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FEF9F5] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#111C33]">7Delights Content Editor</h1>
            <p className="text-sm text-gray-500">
              Changes saved here update 7delights.com immediately
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              View Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>

        {status && (
          <div
            className={`mb-6 p-4 rounded-xl border text-sm flex items-start gap-2.5 ${
              status.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 flex items-center justify-center gap-2 text-gray-500">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading content...</span>
          </div>
        ) : content ? (
          <form onSubmit={handleSave} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-[#111C33] border-b border-gray-100 pb-3">
                Hero Section
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Eyebrow Text
                </label>
                <input
                  type="text"
                  value={content.hero?.eyebrow || ''}
                  onChange={(e) => updateHeroField('eyebrow', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EE3775] text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title Line 1
                </label>
                <input
                  type="text"
                  value={content.hero?.titleLine1 || ''}
                  onChange={(e) => updateHeroField('titleLine1', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EE3775] text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title Line 2 (Script)
                </label>
                <input
                  type="text"
                  value={content.hero?.titleLine2 || ''}
                  onChange={(e) => updateHeroField('titleLine2', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EE3775] text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EE3775] hover:bg-[#d82c66] disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save & Publish
                  </>
                )}
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
