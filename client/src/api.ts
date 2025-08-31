import type { Person, Paged } from './types';

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export async function listPeople(params: { q?: string; page?: number; limit?: number; includeDeleted?: boolean } = {}): Promise<Paged<Person>> {
  const url = new URL(BASE + '/people');
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined) url.searchParams.set(k, String(v));
  });
  const res = await fetch(url);
  return res.json();
}

export async function createPerson(p: Person): Promise<Person> {
  const res = await fetch(BASE + '/people', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
  return res.json();
}

export async function updatePerson(id: string, p: Partial<Person>): Promise<Person> {
  const res = await fetch(BASE + `/people/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) });
  return res.json();
}

export async function deletePerson(id: string) {
  await fetch(BASE + `/people/${id}`, { method: 'DELETE' });
}

export async function restorePerson(id: string) {
  await fetch(BASE + `/people/${id}/restore`, { method: 'POST' });
}

export async function bulkDelete(ids: string[]) {
  await fetch(BASE + '/people/bulk-delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids }) });
}

export async function bulkRestore(ids: string[]) {
  await fetch(BASE + '/people/bulk-restore', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids }) });
}