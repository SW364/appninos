import { storage } from "@/src/utils/storage";
import { MODULE_TITLES } from "@/src/i18n";

export type Note = { id: string; title: string; body: string; updatedAt: string; moduleId?: string };

const KEY = "notes.v1";

// Route id -> module code shown on the home grid.
const MODULE_CODES: Record<string, string> = {
  m1a: "M1.A",
  m1b: "M1.B",
  m2a: "M2.A",
  m2b: "M2.B",
  m3a: "M3.A",
  m4a: "M4.A",
  tita1: "Tita I",
  tita2: "Tita II",
};

export function moduleLabel(id?: string) {
  if (!id) return "";
  const code = MODULE_CODES[id];
  if (!code) return "";
  const title = MODULE_TITLES.en[code];
  return title ? `${code} · ${title}` : code;
}

export async function loadNotes(): Promise<Note[]> {
  const raw = await storage.getItem<string>(KEY, "[]");
  try {
    const list = JSON.parse(raw ?? "[]") as Note[];
    return Array.isArray(list) ? list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) : [];
  } catch {
    return [];
  }
}

async function saveAll(list: Note[]) {
  await storage.setItem(KEY, JSON.stringify(list));
}

export async function getNote(id: string): Promise<Note | undefined> {
  return (await loadNotes()).find((n) => n.id === id);
}

export async function upsertNote(note: Omit<Note, "updatedAt">): Promise<void> {
  const list = await loadNotes();
  const next: Note = { ...note, updatedAt: new Date().toISOString() };
  const i = list.findIndex((n) => n.id === note.id);
  if (i >= 0) list[i] = next;
  else list.unshift(next);
  await saveAll(list);
}

export async function deleteNote(id: string): Promise<void> {
  await saveAll((await loadNotes()).filter((n) => n.id !== id));
}

export const newNoteId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
