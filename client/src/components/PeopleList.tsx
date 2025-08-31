import { useEffect, useMemo, useState } from 'react';
import type { Person } from '../types';
import { listPeople, deletePerson, restorePerson, bulkDelete, bulkRestore, createPerson, updatePerson } from '../api';
import PersonForm from './PersonForm';

export default function PeopleList() {
  const [data, setData] = useState<Person[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [includeDeleted, setIncludeDeleted] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [selected, setSelected] = useState<string[]>([]);
  const [editing, setEditing] = useState<Person | null>(null);
  const [undoIds, setUndoIds] = useState<string[] | null>(null);

  async function reload() {
    const res = await listPeople({ q, page, limit, includeDeleted });
    setData(res.items);
    setTotal(res.total);
    setSelected([]);
  }

  useEffect(() => { reload(); /* eslint-disable-next-line */ }, [q, page, includeDeleted]);

  const pages = useMemo(() => Math.max(1, Math.ceil(total / limit)), [total, limit]);

  async function handleSave(p: Person) {
    if (editing?._id) await updatePerson(editing._id, p);
    else await createPerson(p);
    setEditing(null);
    reload();
  }

  async function handleDelete(id: string) {
    await deletePerson(id);
    setUndoIds([id]);
    reload();
  }

  async function handleUndo() {
    if (!undoIds) return;
    if (undoIds.length === 1) await restorePerson(undoIds[0]);
    else await bulkRestore(undoIds);
    setUndoIds(null);
    reload();
  }

  async function handleBulkDelete() {
    if (selected.length === 0) return;
    await bulkDelete(selected);
    setUndoIds(selected);
    reload();
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <input placeholder="Search name / email / phone" value={q} onChange={(e) => setQ(e.target.value)} />
        <label style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <input type="checkbox" checked={includeDeleted} onChange={(e) => setIncludeDeleted(e.target.checked)} /> Include deleted
        </label>
        <button onClick={() => setEditing({ firstName: '', lastName: '', jobTitle: '', company: '', phones: [], emails: [], addresses: [] })}>+ New</button>
        <button onClick={handleBulkDelete} disabled={selected.length === 0}>Bulk delete</button>
        {undoIds && (
          <button onClick={handleUndo}>Undo delete ({undoIds.length})</button>
        )}
        <span style={{ marginLeft: 'auto' }}>Total: {total}</span>
      </div>

      {editing && (
        <PersonForm initial={editing._id ? editing : undefined} onSave={handleSave} onCancel={() => setEditing(null)} />
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Company / Title</th>
            <th>Primary Email</th>
            <th>Primary Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p._id} style={{ borderTop: '1px solid #eee', opacity: p.deleted ? 0.6 : 1 }}>
              <td>
                <input type="checkbox" checked={selected.includes(p._id!)} onChange={(e) => setSelected((prev) => e.target.checked ? [...prev, p._id!] : prev.filter((id) => id !== p._id))} />
              </td>
              <td>{p.firstName} {p.lastName}</td>
              <td>{p.company ?? ''} {p.jobTitle ? `— ${p.jobTitle}` : ''}</td>
              <td>{p.emails?.[0]?.address ?? '-'}</td>
              <td>{p.phones?.[0]?.number ?? '-'}</td>
              <td>{p.deleted ? 'Deleted' : 'Active'}</td>
              <td>
                <button onClick={() => setEditing(p)}>Edit</button>{' '}
                {!p.deleted ? (
                  <button onClick={() => handleDelete(p._id!)}>Delete</button>
                ) : (
                  <button onClick={async () => { await restorePerson(p._id!); reload(); }}>Restore</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>Prev</button>
        <span>Page {page} / {pages}</span>
        <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page >= pages}>Next</button>
      </div>
    </div>
  );
}