import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import {
  createContact,
  deleteContact,
  getContact,
  updateContact,
} from '../services/api/contacts.js';

const emptyForm = {
  name: '',
  relationshipType: 'Collector',
  context: '',
  preferredContactMethod: '',
  email: '',
  phoneNumber: '',
  website: '',
  instagram: '',
  cityLocation: '',
  lastMeaningfulTouchpoint: '',
  followUpDate: '',
  notes: '',
};

export function ContactFormPage() {
  const navigate = useNavigate();
  const { contactId } = useParams();
  const [form, setForm] = useState(emptyForm);
  const [isLoading, setIsLoading] = useState(Boolean(contactId));
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const isEditing = Boolean(contactId);

  useEffect(() => {
    if (!contactId) {
      setForm(emptyForm);
      setIsLoading(false);
      return;
    }

    let isActive = true;

    async function loadContact() {
      setIsLoading(true);
      setError('');

      try {
        const response = await getContact(contactId);
        if (!isActive) {
          return;
        }
        setForm({
          name: response.name ?? '',
          relationshipType: response.relationshipType ?? 'Collector',
          context: response.context ?? '',
          cityLocation: response.cityLocation ?? '',
          preferredContactMethod: response.preferredContactMethod ?? '',
          email: response.email ?? '',
          phoneNumber: response.phoneNumber ?? '',
          website: response.website ?? '',
          instagram: response.instagram ?? '',
          lastMeaningfulTouchpoint: response.lastMeaningfulTouchpoint ?? '',
          followUpDate: response.followUpDate ?? '',
          notes: response.notes ?? '',
        });
      } catch (loadError) {
        if (!isActive) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Unable to load contact.');
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadContact();

    return () => {
      isActive = false;
    };
  }, [contactId]);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    setError('');

    try {
      if (isEditing) {
        await updateContact(contactId, form);
      } else {
        await createContact(form);
      }
      setForm(emptyForm);
      navigate('/contacts');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save contact.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!contactId || !window.confirm('Delete this contact?')) {
      return;
    }

    setError('');

    try {
      await deleteContact(contactId);
      navigate('/contacts');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete contact.');
    }
  }

  if (!isLoading && isEditing && error === 'Contact not found.') {
    return <Navigate to="/contacts" replace />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditing ? 'Edit contact' : 'Add contact'}
        title={isEditing ? 'Update contact record' : 'Create a new contact record'}
        description="Keep relationship context, recent touchpoints, and follow-up timing in the same archive as the work."
        actions={
          <>
            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Cancel
            </Link>
            <button
              type="submit"
              form="contact-form"
              disabled={isSaving}
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[rgba(33,26,21,0.88)] focus:outline-none focus:ring-2 focus:ring-[rgba(33,26,21,0.25)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[rgba(33,26,21,0.45)] disabled:text-white/80"
            >
              <Save size={16} />
              {isSaving ? 'Saving...' : 'Save contact'}
            </button>
            {isEditing ? (
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
              >
                <Trash2 size={16} />
                Delete
              </button>
            ) : null}
          </>
        }
      />

      <form id="contact-form" onSubmit={handleSubmit}>
        <SectionCard className="px-0">
          {isLoading ? (
            <p className="mb-6 text-sm text-[var(--color-muted)]">Loading contact...</p>
          ) : null}
          {error && error !== 'Contact not found.' ? (
            <p className="mb-6 text-sm text-[var(--color-danger)]">{error}</p>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Name', 'name', 'text'],
              ['Context', 'context', 'text'],
              ['Preferred Contact Method', 'preferredContactMethod', 'text'],
              ['Email', 'email', 'email'],
              ['Phone Number', 'phoneNumber', 'text'],
              ['Website', 'website', 'url'],
              ['Instagram', 'instagram', 'text'],
              ['City/Location', 'cityLocation', 'text'],
              ['Last Meaningful Touchpoint', 'lastMeaningfulTouchpoint', 'text'],
              ['Follow-up Date', 'followUpDate', 'date'],
              ['Notes', 'notes', 'text'],
            ].map(([label, key, type]) => (
              <label key={key} className="grid gap-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {label}
                </span>
                {key === 'notes' ? (
                  <textarea
                    rows={4}
                    value={form[key]}
                    onChange={(event) => updateField(key, event.target.value)}
                    className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
                  />
                ) : (
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(event) => updateField(key, event.target.value)}
                    className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
                  />
                )}
              </label>
            ))}

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Relationship Type
              </span>
              <select
                value={form.relationshipType}
                onChange={(event) => updateField('relationshipType', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Collector', 'Gallery', 'Curator', 'Artist', 'Press', 'Venue', 'Mentor', 'Collaborator', 'Buyer', 'Designer', 'Other'].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
