export interface SharedResumeSnapshot {
  id: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

const STORAGE_PREFIX = 'resume-share:';

function makeId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `share-${Math.random().toString(36).slice(2, 10)}`;
}

export function createShareLink(payload: Record<string, unknown>) {
  const id = makeId();
  const snapshot: SharedResumeSnapshot = {
    id,
    payload,
    createdAt: new Date().toISOString(),
  };
  window.localStorage.setItem(`${STORAGE_PREFIX}${id}`, JSON.stringify(snapshot));
  return `${window.location.origin}/preview?share=${id}`;
}

export function loadSharedResume(token?: string | null) {
  if (!token) return null;
  const payload = window.localStorage.getItem(`${STORAGE_PREFIX}${token}`);
  if (!payload) return null;
  try {
    const parsed = JSON.parse(payload) as SharedResumeSnapshot;
    return parsed.payload;
  } catch {
    return null;
  }
}
