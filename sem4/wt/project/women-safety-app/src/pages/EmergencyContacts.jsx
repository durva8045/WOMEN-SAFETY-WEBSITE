import { useState } from 'react';
import { toast } from 'react-toastify';
import { HiPencil, HiTrash } from 'react-icons/hi';
import { getContacts, saveContacts } from '../utils/storage';
import './EmergencyContacts.css';

function newId() {
  return `c_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState(() => getContacts());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relation, setRelation] = useState('');
  const [editingId, setEditingId] = useState(null);

  const persist = (next) => {
    setContacts(next);
    saveContacts(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = name.trim();
    const p = phone.trim().replace(/\s/g, '');
    const rel = relation.trim();
    if (!n || !p) {
      toast.warning('Please enter name and phone number.');
      return;
    }
    if (editingId) {
      const next = contacts.map((c) => {
        if (c.id !== editingId) return c;
        const updated = { ...c, name: n, phone: p };
        if (rel) updated.relation = rel;
        else delete updated.relation;
        return updated;
      });
      persist(next);
      toast.success('Contact updated');
      setEditingId(null);
    } else {
      const newContact = { id: newId(), name: n, phone: p };
      if (rel) newContact.relation = rel;
      persist([...contacts, newContact]);
      toast.success('Contact added');
    }
    setName('');
    setPhone('');
    setRelation('');
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setName(c.name);
    setPhone(c.phone);
    setRelation(c.relation || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = (id) => {
    if (!window.confirm('Remove this contact?')) return;
    persist(contacts.filter((c) => c.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setName('');
      setPhone('');
      setRelation('');
    }
    toast.info('Contact removed');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName('');
    setPhone('');
    setRelation('');
  };

  return (
    <div className="page-shell">
      <h1 className="page-title">Emergency Contacts</h1>
      <p className="page-sub">
        <strong>Build your trusted network.</strong> Add the contact details of family, close friends, or colleagues who should be instantly notified during an emergency. Ensure they are aware you have added them as an emergency contact. Your contacts are heavily encrypted and stored strictly on this device.
      </p>

      <form className="card" onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 14px', fontSize: '1rem' }}>
          {editingId ? 'Edit contact' : 'Add contact'}
        </h2>
        <label className="label" htmlFor="ec-name">
          Name
        </label>
        <input
          id="ec-name"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Durva Joshi"
          autoComplete="name"
        />
        <label className="label" htmlFor="ec-relation" style={{ marginTop: 12 }}>
          Relationship <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>(optional)</span>
        </label>
        <input
          id="ec-relation"
          className="input"
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
          placeholder="e.g. Family, Friend, Neighbor"
          autoComplete="off"
        />
        <label className="label" htmlFor="ec-phone" style={{ marginTop: 12 }}>
          Phone
        </label>
        <input
          id="ec-phone"
          className="input"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 … or local number"
          autoComplete="tel"
        />
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {editingId ? 'Save changes' : 'Add contact'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {contacts.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center' }}>
          No contacts yet. Add your first trusted number above.
        </p>
      ) : (
        <ul className="stagger-list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {contacts.map((c) => (
            <li key={c.id} className="card">
              <div className="contact-card__row">
                <div className="contact-card__main">
                  <p className="contact-card__name">{c.name}</p>
                  {c.relation ? (
                    <span className="contact-card__badge">{c.relation}</span>
                  ) : null}
                  <div className="contact-card__links">
                    <a href={`tel:${c.phone}`}>Call</a>
                    <a href={`sms:${c.phone}`} className="contact-card__link-muted">
                      Text / SMS
                    </a>
                  </div>
                </div>
                <div className="contact-card__actions">
                  <button
                    type="button"
                    className="app-header__icon-btn"
                    aria-label={`Edit ${c.name}`}
                    onClick={() => startEdit(c)}
                  >
                    <HiPencil />
                  </button>
                  <button
                    type="button"
                    className="app-header__icon-btn"
                    style={{ color: '#c9184a' }}
                    aria-label={`Delete ${c.name}`}
                    onClick={() => remove(c.id)}
                  >
                    <HiTrash />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
