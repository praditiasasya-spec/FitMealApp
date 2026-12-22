import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

const USERS_KEY = 'mk_users';
const SESSION_KEY = 'mk_session';
const SESSION_MS = 1000 * 60 * 60 * 24 * 7; // token berlaku 7 hari
export const DEMO_CODE = '123456';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// Password TIDAK disimpan plain-text: di-hash SHA-256 + salt (email).
const hashPassword = async (pw, salt) => {
  const text = `${salt.toLowerCase()}::${pw}`;
  try {
    return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text);
  } catch {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
    return `fallback_${h}`;
  }
};

// Token dummy ala JWT (mock). Di UAS diganti token dari backend asli.
const makeToken = () => `mk.${Date.now().toString(36)}.${Math.random().toString(36).slice(2, 14)}`;

const getUsers = async () => {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  let users = raw ? JSON.parse(raw) : [];
  if (!users.find((u) => u.email === 'demo@moodkitchen.app')) {
    users = [
      ...users,
      { name: 'Demo Chef', email: 'demo@moodkitchen.app', bio: 'Home cook & meal prepper', hash: await hashPassword('Demo1234', 'demo@moodkitchen.app') },
    ];
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  return users;
};
const saveUsers = (users) => AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null); // { token, expiresAt, user }
  const [loading, setLoading] = useState(true);
  const [pendingReset, setPendingReset] = useState(null); // { email, verified }

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) {
          const s = JSON.parse(raw);
          if (s.expiresAt > Date.now()) setSession(s);
          else await AsyncStorage.removeItem(SESSION_KEY);
        }
      } catch {}
      await delay(500);
      setLoading(false);
    })();
  }, []);

  const startSession = async (u) => {
    const user = { name: u.name, email: u.email, bio: u.bio || '' };
    const s = { token: makeToken(), expiresAt: Date.now() + SESSION_MS, user };
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(s));
    setSession(s);
  };

  const api = useMemo(
    () => ({
      user: session?.user || null,
      token: session?.token || null,
      loading,
      pendingEmail: pendingReset?.email,

      signIn: async (email, password) => {
        await delay(600);
        const users = await getUsers();
        const u = users.find((x) => x.email === email.trim().toLowerCase());
        if (!u) throw new Error('Akun tidak ditemukan. Silakan daftar terlebih dahulu.');
        const hash = await hashPassword(password, u.email);
        if (hash !== u.hash) throw new Error('Email atau password salah.');
        await startSession(u);
      },

      signUp: async (name, email, password) => {
        await delay(700);
        const users = await getUsers();
        const mail = email.trim().toLowerCase();
        if (users.find((x) => x.email === mail)) throw new Error('Email sudah terdaftar.');
        const u = { name: name.trim(), email: mail, bio: '', hash: await hashPassword(password, mail) };
        await saveUsers([...users, u]);
        await startSession(u);
      },

      requestReset: async (email) => {
        await delay(700);
        const users = await getUsers();
        const mail = email.trim().toLowerCase();
        if (!users.find((x) => x.email === mail)) throw new Error('Email tidak terdaftar.');
        setPendingReset({ email: mail, verified: false });
        return DEMO_CODE; // di aplikasi nyata kode dikirim lewat email/SMS
      },

      verifyCode: async (code) => {
        await delay(500);
        if (code !== DEMO_CODE) throw new Error('Kode verifikasi salah.');
        setPendingReset((p) => ({ ...p, verified: true }));
      },

      resetPassword: async (password) => {
        await delay(600);
        if (!pendingReset?.verified) throw new Error('Verifikasi kode terlebih dahulu.');
        const users = await getUsers();
        const next = await Promise.all(
          users.map(async (u) => (u.email === pendingReset.email ? { ...u, hash: await hashPassword(password, u.email) } : u))
        );
        await saveUsers(next);
        setPendingReset(null);
      },

      updateProfile: async (patch) => {
        const users = await getUsers();
        await saveUsers(users.map((u) => (u.email === session.user.email ? { ...u, ...patch } : u)));
        const s = { ...session, user: { ...session.user, ...patch } };
        await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(s));
        setSession(s);
      },

      signOut: async () => {
        await AsyncStorage.removeItem(SESSION_KEY);
        setSession(null);
      },
    }),
    [session, loading, pendingReset]
  );

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
