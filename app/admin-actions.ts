'use server';

import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { cookies, headers } from 'next/headers';

export type ProjectStatus = 'live' | 'development';

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  mark: string;
  accent: string;
  website?: string;
  repository?: string;
  image?: string;
};

type ActionResult =
  | { ok: true; project: Project; storage: 'file' | 'export-only' }
  | { ok: false; message: string };

const cookieName = 'portfolio_admin_session';
const sessionLengthSeconds = 60 * 60 * 8;
const maxImageBytes = 2 * 1024 * 1024;
const attempts = new Map<string, { count: number; until: number }>();
const projectFile = path.join(process.cwd(), 'data', 'projects.json');

function passwordKey(password: string) {
  return createHmac('sha256', 'portfolio-admin-session-key').update(password).digest();
}

function signature(expiresAt: string, password: string) {
  return createHmac('sha256', passwordKey(password)).update(expiresAt).digest('hex');
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function safeUrl(value: unknown) {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string' || value.length > 2048) throw new Error('URL terlalu panjang.');
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('Masukkan URL lengkap yang diawali https://.');
  }
  if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.username || parsed.password) {
    throw new Error('URL hanya boleh menggunakan https://.');
  }
  return parsed.toString();
}

function validateImage(value: unknown) {
  if (value === undefined || value === '') return undefined;
  if (typeof value !== 'string' || value.length > Math.ceil(maxImageBytes * 4 / 3) + 100) {
    throw new Error('Ukuran gambar maksimal 2 MB.');
  }
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) throw new Error('Gambar harus JPG, PNG, atau WebP yang valid.');
  const [, declaredType, encoded] = match;
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length > maxImageBytes) throw new Error('Ukuran gambar maksimal 2 MB.');
  const actualType = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    ? 'image/jpeg'
    : bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
      ? 'image/png'
      : bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP'
        ? 'image/webp'
        : '';
  if (!actualType || actualType !== declaredType) throw new Error('Isi file tidak cocok dengan format gambar yang diizinkan.');
  return value;
}

async function hasAdminSession() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) return false;
  const token = (await cookies()).get(cookieName)?.value || '';
  const [expiresAt, digest, extra] = token.split('.');
  if (!expiresAt || !digest || extra || !/^\d{13}$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Date.now()) return false;
  return safeEqual(digest, signature(expiresAt, password));
}

export async function checkAdminSession() {
  return hasAdminSession();
}

export async function loginAdmin(formData: FormData) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) {
    return { ok: false as const, message: 'Atur ADMIN_PASSWORD dengan minimal 12 karakter di environment server.' };
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get('x-real-ip') || requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const global = attempts.get('global');
  const local = attempts.get(ip);
  if ((global && global.until > now && global.count >= 80) || (local && local.until > now && local.count >= 5)) {
    return { ok: false as const, message: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' };
  }

  const submitted = formData.get('password');
  const candidate = typeof submitted === 'string' && submitted.length <= 256 ? submitted : '';
  const valid = candidate.length > 0 && safeEqual(candidate, password);
  if (!valid) {
    for (const [key, current] of attempts) if (current.until <= now) attempts.delete(key);
    const update = (key: string) => {
      const current = attempts.get(key);
      attempts.set(key, current && current.until > now
        ? { count: current.count + 1, until: current.until }
        : { count: 1, until: now + 15 * 60 * 1000 });
    };
    update('global');
    update(ip);
    return { ok: false as const, message: 'Password admin belum cocok.' };
  }

  attempts.delete(ip);
  const expiresAt = String(now + sessionLengthSeconds * 1000);
  (await cookies()).set(cookieName, `${expiresAt}.${signature(expiresAt, password)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: sessionLengthSeconds,
  });
  return { ok: true as const };
}

export async function logoutAdmin() {
  (await cookies()).delete(cookieName);
}

export async function saveProject(raw: string): Promise<ActionResult> {
  if (!(await hasAdminSession())) return { ok: false, message: 'Sesi admin berakhir. Silakan masuk kembali.' };
  if (typeof raw !== 'string' || raw.length > 3_100_000) return { ok: false, message: 'Data proyek terlalu besar.' };

  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    input = parsed as Record<string, unknown>;
  } catch {
    return { ok: false, message: 'Data proyek tidak valid.' };
  }

  try {
    const name = cleanText(input.name, 80);
    const description = cleanText(input.description, 600);
    if (!name || !description) throw new Error('Judul dan deskripsi wajib diisi.');
    if (input.status !== 'live' && input.status !== 'development') throw new Error('Pilih status proyek yang tersedia.');
    const id = typeof input.id === 'string' && /^[a-z0-9-]{1,80}$/.test(input.id) ? input.id : randomUUID();
    const project: Project = {
      id,
      name,
      description,
      status: input.status,
      mark: cleanText(input.mark, 4) || name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase(),
      accent: typeof input.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(input.accent) ? input.accent : '#38bdf8',
      website: safeUrl(input.website),
      repository: safeUrl(input.repository),
      image: validateImage(input.image),
    };

    if (process.env.VERCEL === '1') return { ok: true, project, storage: 'export-only' };

    const current = JSON.parse(await readFile(projectFile, 'utf8')) as Project[];
    const index = current.findIndex((item) => item.id === id);
    if (input.id && index < 0) throw new Error('Proyek tidak ditemukan. Muat ulang halaman lalu coba lagi.');
    const updated = index >= 0
      ? current.map((item, itemIndex) => itemIndex === index ? project : item)
      : [...current, project];
    const temporaryFile = `${projectFile}.${randomUUID()}.tmp`;
    await mkdir(path.dirname(projectFile), { recursive: true });
    await writeFile(temporaryFile, `${JSON.stringify(updated, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
    await rename(temporaryFile, projectFile);
    return { ok: true, project, storage: 'file' };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'Perubahan proyek gagal disimpan.' };
  }
}
