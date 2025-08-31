import { useState } from 'react';
import type { Person } from '../types';

export default function PersonForm({ initial, onSave, onCancel }: { initial?: Person; onSave: (p: Person) => void; onCancel: () => void }) {
  const [form, setForm] = useState<Person>(
    initial ?? { firstName: '', lastName: '', jobTitle: '', company: '', phones: [], emails: [], addresses: [] }
  );

  const bind = (key: keyof Person) => ({
    value: (form[key] as any) ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <input placeholder="First name" {...bind('firstName')} />
        <input placeholder="Last name" {...bind('lastName')} />
        <input placeholder="Job title" {...bind('jobTitle')} />
        <input placeholder="Company" {...bind('company')} />
      </div>

      <div style={{ marginTop: 8 }}>
        <ArrayEditor title="Phones" items={form.phones} newItem={() => ({ label: '', number: '' })} keys={['label', 'number'] as const} onChange={(phones) => setForm({ ...form, phones })} />
        <ArrayEditor title="Emails" items={form.emails} newItem={() => ({ label: '', address: '' })} keys={['label', 'address'] as const} onChange={(emails) => setForm({ ...form, emails })} />
        <ArrayEditor title="Addresses" items={form.addresses} newItem={() => ({ line1: '', line2: '', city: '', state: '', country: '', postalCode: '' })} keys={['line1', 'line2', 'city', 'state', 'country', 'postalCode'] as const} onChange={(addresses) => setForm({ ...form, addresses })} />
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={() => onSave(form)}>Save</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

function ArrayEditor<T extends Record<string, any>, K extends readonly (keyof T)[]>({ title, items, newItem, keys, onChange }: { title: string; items: T[]; newItem: () => T; keys: K; onChange: (val: T[]) => void }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{title}</strong>
        <button onClick={() => onChange([...(items ?? []), newItem()])}>+ Add</button>
      </div>
      {(items ?? []).map((it, idx) => (
        <div key={idx} style={{ display: 'grid', gridTemplateColumns: `repeat(${keys.length}, 1fr) auto`, gap: 6, marginTop: 6 }}>
          {keys.map((k) => (
            <input key={String(k)} placeholder={String(k)} value={it[k] ?? ''} onChange={(e) => onChange(items.map((x, i) => (i === idx ? { ...x, [k]: e.target.value } : x)))} />
          ))}
          <button onClick={() => onChange(items.filter((_, i) => i !== idx))}>Remove</button>
        </div>
      ))}
    </div>
  );
}