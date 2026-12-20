const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY || '';
const FIREBASE_PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID || '';

export function isFirebaseConfigured() {
  return Boolean(FIREBASE_API_KEY && FIREBASE_PROJECT_ID);
}

export async function fetchSiteContent(id = 'home') {
  if (!isFirebaseConfigured()) return null;
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/site_content/${encodeURIComponent(id)}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const doc = await res.json();
  const raw = doc?.fields?.dataJson?.stringValue;
  return raw ? JSON.parse(raw) : null;
}

export async function signInFirebase(email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || 'Invalid email or password');
  }
  return data.idToken;
}

export async function saveSiteContent(id, contentData, idToken) {
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/site_content/${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      fields: {
        dataJson: { stringValue: JSON.stringify(contentData) },
      },
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Failed to save (${res.status})`);
  }
}
