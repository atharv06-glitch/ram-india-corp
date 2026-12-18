import { useState, useRef, useEffect } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { enquiryProjects, configurations } from '../../data/projects';
import { site } from '../../data/site';
import { submitEnquiry } from '../../lib/submitEnquiry';

export default function EnquiryForm({
  initialProject = enquiryProjects[0],
  initialScheduleVisit = false,
  source = 'Contact Section',
  onSuccess,
}) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState(initialProject);
  const [configuration, setConfiguration] = useState('3 BHK');
  const [scheduleVisit, setScheduleVisit] = useState(initialScheduleVisit);
  const [isNri, setIsNri] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const mountTimeRef = useRef(Date.now());

  useEffect(() => {
    if (initialProject) setProject(initialProject);
  }, [initialProject]);

  useEffect(() => {
    setScheduleVisit(initialScheduleVisit);
  }, [initialScheduleVisit]);

  // A row without a preset option (e.g. a completed project) is added to the
  // list, so the dropdown always shows what will be sent.
  const projectOptions = enquiryProjects.includes(initialProject)
    ? enquiryProjects
    : [initialProject, ...enquiryProjects];

  const validate = () => {
    const next = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      next.mobile = 'Please enter a valid mobile number (with country code).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!project) {
      next.project = 'Please select a project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setStatus('submitting');
    try {
      await submitEnquiry({
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        project,
        configuration,
        scheduleVisit,
        isNri,
        website,
        source,
        elapsedMs: Date.now() - mountTimeRef.current,
      });
      setStatus('success');
      onSuccess?.();
    } catch (err) {
      setStatus('error');
      setServerError(err?.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="border border-emerald-200 bg-emerald-50/70 p-6 text-ink" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h4 className="font-display text-lg font-bold tracking-[0.04em] uppercase">
              THANK YOU, {fullName.toUpperCase()}.
            </h4>
            <p className="mt-1 text-sm font-light text-muted">
              Our team has received your enquiry for <strong>{project}</strong> and will call you
              back shortly with brochures, floor plans and site-visit slots.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setFullName('');
                setMobile('+91 ');
                setEmail('');
                mountTimeRef.current = Date.now();
              }}
              className="mt-4 cursor-pointer text-xs font-medium text-brand-blue underline"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${source}`}>Website</label>
        <input
          id={`website-${source}`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`fullName-${source}`}
            className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase"
          >
            FULL NAME
          </label>
          <input
            id={`fullName-${source}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Aditi Kulkarni"
            className="mt-2 w-full border-b border-ink/20 bg-transparent pb-2.5 text-sm text-ink placeholder:text-muted/55 focus:border-brand-blue focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`mobile-${source}`}
            className="block text-[10px] font-medium tracking-[0.18em] text-brand-blue uppercase"
          >
            MOBILE NUMBER
          </label>
          <input
            id={`mobile-${source}`}
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-2 w-full border-b border-brand-blue bg-transparent pb-2.5 text-sm text-ink placeholder:text-muted/55 focus:outline-none"
          />
          {errors.mobile && (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`email-${source}`}
          className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase"
        >
          EMAIL ADDRESS
        </label>
        <input
          id={`email-${source}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="mt-2 w-full border-b border-ink/20 bg-transparent pb-2.5 text-sm text-ink placeholder:text-muted/55 focus:border-brand-blue focus:outline-none"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-600" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`project-${source}`}
          className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase"
        >
          PROJECT OF INTEREST
        </label>
        <select
          id={`project-${source}`}
          value={project}
          onChange={(e) => setProject(e.target.value)}
          className="mt-2 w-full cursor-pointer border-b border-ink/20 bg-transparent pb-2.5 text-sm text-ink focus:border-brand-blue focus:outline-none"
        >
          {projectOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {errors.project && (
          <p className="mt-1.5 text-xs text-red-600" role="alert">
            {errors.project}
          </p>
        )}
      </div>

      <div>
        <span className="block text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
          CONFIGURATION
        </span>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {configurations.map((cfg) => {
            const active = configuration === cfg;
            return (
              <button
                key={cfg}
                type="button"
                onClick={() => setConfiguration(cfg)}
                aria-pressed={active}
                className={`cursor-pointer border px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-navy bg-navy text-white'
                    : 'border-ink/15 bg-white text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {cfg}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <label className="flex cursor-pointer items-center gap-3 text-xs font-light text-muted">
          <input
            type="checkbox"
            checked={scheduleVisit}
            onChange={(e) => setScheduleVisit(e.target.checked)}
            className="h-4 w-4 accent-brand-blue"
          />
          <span>I&apos;d like to schedule a site visit</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3 text-xs font-light text-muted">
          <input
            type="checkbox"
            checked={isNri}
            onChange={(e) => setIsNri(e.target.checked)}
            className="h-4 w-4 accent-brand-blue"
          />
          <span>I&apos;m an NRI, please contact me on WhatsApp</span>
        </label>
      </div>

      {status === 'error' && (
        <div
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-xs text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">{serverError}</p>
            <p className="mt-1">
              You can also reach us directly at{' '}
              <a href={site.phoneHref} className="font-semibold underline">
                {site.phone}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex cursor-pointer items-center justify-center gap-3 bg-brand-blue px-7 py-4 text-xs font-medium text-white transition-colors hover:bg-[#165896] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{status === 'submitting' ? 'Sending...' : 'Request a Call Back'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <p className="text-[11px] font-light leading-snug text-muted/80 sm:max-w-[230px]">
          By submitting, you agree to be contacted by Ram India Corp about your enquiry.
        </p>
      </div>
    </form>
  );
}
