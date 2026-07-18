// src/services/auth.ts
export interface UserRecord {
  name: string;
  email: string;
  password: string; // stored in plain text for this simple example (not for production)
}

const USERS_KEY = "app_users";
const AUTH_KEY = "auth_user";

function loadUsers(): UserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: UserRecord[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(u: UserRecord): { success: boolean; message?: string } {
  const users = loadUsers();
  const exists = users.find((x) => x.email.toLowerCase() === u.email.toLowerCase());
  if (exists) return { success: false, message: "An account with this email already exists." };
  users.push(u);
  saveUsers(users);
  localStorage.setItem(AUTH_KEY, JSON.stringify({ name: u.name, email: u.email }));
  // notify app of auth change
  try { window.dispatchEvent(new Event("authChange")); } catch {}
  return { success: true };
}

export function loginUser(email: string, password: string): { success: boolean; message?: string } {
  const users = loadUsers();
  const user = users.find((x) => x.email.toLowerCase() === email.toLowerCase());
  if (!user) return { success: false, message: "No account found for this email." };
  if (user.password !== password) return { success: false, message: "Invalid credentials." };
  localStorage.setItem(AUTH_KEY, JSON.stringify({ name: user.name, email: user.email }));
  // notify app of auth change
  try { window.dispatchEvent(new Event("authChange")); } catch {}
  return { success: true };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
  // notify app of auth change
  try { window.dispatchEvent(new Event("authChange")); } catch {}
}

export function getCurrentUser(): { name: string; email: string } | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
