import { useState } from 'react';
import { DATA } from '../data/portfolio';
import BackButton from './BackButton';

export default function Contact({ setPage }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const inputCls = (field) =>
    `w-full bg-[var(--bg-card)] border rounded-lg px-4 py-3
     text-[var(--text)] font-['DM_Sans'] text-[0.9rem] outline-none
     placeholder:text-[var(--text-muted)] transition-colors duration-200
     ${errors[field] ? 'border-red-500/60 focus:border-red-400' : 'border-[#333] focus:border-[var(--accent)]'}`;

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-14 page-enter">
        <BackButton setPage={setPage} />

        <p className="font-syne font-semibold text-xs text-[var(--accent)] uppercase tracking-widest mb-2">
          Get in touch
        </p>
        <h2 className="font-syne font-extrabold text-4xl text-[var(--text)] mb-10 accent-line">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left — intro + links */}
          <div>
            <p className="text-[var(--text-dim)] text-[0.95rem] leading-[1.8] mb-7">
              {DATA.contact.intro}
            </p>
            <div className="flex flex-col gap-3">
              {DATA.contact.links.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-xl
                             bg-[var(--bg-card)] border border-[#333]
                             text-[var(--text-dim)] text-[0.9rem]
                             hover:border-[var(--accent)] hover:text-[var(--accent)]
                             transition-all duration-200"
                >
                  <span>{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-[0.75rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">
                Name
              </label>
              <input
                className={inputCls('name')}
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
              {errors.name && <span className="text-red-400 text-xs">{errors.name}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[0.75rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">
                Email
              </label>
              <input
                className={inputCls('email')}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
              {errors.email && <span className="text-red-400 text-xs">{errors.email}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[0.75rem] font-medium text-[var(--text-muted)] uppercase tracking-wider">
                Message
              </label>
              <textarea
                className={`${inputCls('message')} min-h-[120px] resize-y`}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
              />
              {errors.message && <span className="text-red-400 text-xs">{errors.message}</span>}
            </div>

            {sent && (
              <div className="bg-[var(--accent-dim)] border border-[var(--accent)]
                              text-[var(--accent)] text-sm px-4 py-3 rounded-lg">
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}

            <button
              onClick={handleSubmit}
              className="bg-[var(--accent)] text-[#1a1a1a] font-syne font-bold text-[0.9rem]
                         px-7 py-3 rounded-lg w-fit mt-1
                         hover:opacity-85 transition-opacity duration-200
                         shadow-lg shadow-[var(--accent)]/10"
            >
              Send Message →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}