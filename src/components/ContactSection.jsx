import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { buildWhatsAppUrl, instituteConfig } from '../config/instituteConfig';
import { coursesData } from '../data/coursesData';
import { DemoBadge } from './ui/DemoBadge';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const INITIAL_FORM_STATE = {
  studentName: '',
  phone: '',
  course: '',
  preferredTime: '',
};

/**
 * Normalizes phone input and checks for a valid 10-digit Indian mobile number
 * (optionally prefixed with +91 or leading 0).
 */
function validateIndianPhone(rawPhone) {
  const cleaned = rawPhone.replace(/[\s\-()]/g, '');
  let normalized = cleaned;

  if (cleaned.startsWith('+91')) {
    normalized = cleaned.slice(3);
  } else if (cleaned.length === 12 && cleaned.startsWith('91')) {
    normalized = cleaned.slice(2);
  } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
    normalized = cleaned.slice(1);
  }

  return /^[6-9]\d{9}$/.test(normalized);
}

function validateEnquiryFields(values) {
  const errors = {};
  const trimmedName = values.studentName.trim();

  if (!trimmedName) {
    errors.studentName = 'Please enter the student name.';
  } else if (trimmedName.length < 2) {
    errors.studentName = 'Student name must be at least 2 characters.';
  } else if (!/^[a-zA-Z\s.'-]+$/.test(trimmedName)) {
    errors.studentName = 'Please use letters and standard punctuation only.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a 10-digit mobile number.';
  } else if (!validateIndianPhone(values.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., 98765 43210).';
  }

  if (!values.course) {
    errors.course = 'Please select a course or counselling option.';
  }

  if (!values.preferredTime) {
    errors.preferredTime = 'Please select your preferred contact time.';
  }

  return errors;
}

export function ContactSection({ selectedCourse, focusTrigger }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (selectedCourse) {
      setFormValues((prev) => ({ ...prev, course: selectedCourse }));
      setSubmittedSnapshot(null);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.course;
        return next;
      });
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (focusTrigger > 0 && nameInputRef.current) {
      const timer = setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [focusTrigger]);

  const handleFieldChange = (field, value) => {
    const nextValues = { ...formValues, [field]: value };
    setFormValues(nextValues);
    if (touched[field]) {
      const validation = validateEnquiryFields(nextValues);
      setErrors(validation);
    }
  };

  const handleBlur = (field) => {
    const nextTouched = { ...touched, [field]: true };
    setTouched(nextTouched);
    setErrors(validateEnquiryFields(formValues));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const allTouched = {
      studentName: true,
      phone: true,
      course: true,
      preferredTime: true,
    };
    setTouched(allTouched);

    const validationErrors = validateEnquiryFields(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedSnapshot({
      studentName: formValues.studentName.trim(),
      phone: formValues.phone.trim(),
      course: formValues.course,
      preferredTime: formValues.preferredTime,
    });
  };

  const handleReset = () => {
    setSubmittedSnapshot(null);
    setFormValues({
      ...INITIAL_FORM_STATE,
      course: selectedCourse || '',
    });
    setTouched({});
    setErrors({});
  };

  const customWhatsAppHref = submittedSnapshot
    ? buildWhatsAppUrl(
        `Hello ${instituteConfig.brand.name} (Demo), my name is ${submittedSnapshot.studentName}. I am interested in ${submittedSnapshot.course}. Preferred callback time: ${submittedSnapshot.preferredTime}. Phone: ${submittedSnapshot.phone}.`
      )
    : buildWhatsAppUrl();

  const { contact } = instituteConfig;

  return (
    <section id="contact" className="bg-[#101B35] py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader
              theme="dark"
              eyebrow="Admission Enquiry"
              demoLabel="Interactive Demo Form"
              title="Speak with an academic advisor about batch fit"
              description="Test the admission enquiry workflow below or reach out via the configurable WhatsApp option. No backend is connected in this demonstration build."
            />
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-8 rounded-xl border border-white/14 bg-[#172648] p-6">
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Direct WhatsApp Alternative
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Uses configurable placeholder number ({contact.whatsappDisplay})
                  </p>
                </div>
                <DemoBadge tone="dark">Placeholder Number</DemoBadge>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Indian parents and students frequently prefer WhatsApp over phone calls for
                fee sheets, batch timings, and syllabus PDFs. Clicking below opens a pre-filled
                WhatsApp message configured in{' '}
                <code className="rounded bg-[#101B35] px-1.5 py-0.5 font-mono text-xs text-[#FBBF24]">
                  instituteConfig.js
                </code>
                .
              </p>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#FBBF24]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Enquire on WhatsApp (Demo Link)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <dl className="mt-6 space-y-4 rounded-xl border border-white/12 bg-[#0B1326]/65 p-6 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="font-medium text-white">Admissions Helpline (Placeholder)</dt>
                  <dd className="mt-0.5 font-mono text-slate-300">{contact.phoneDisplay}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="font-medium text-white">Demo Email Address</dt>
                  <dd className="mt-0.5 font-mono text-slate-300">{contact.email}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="font-medium text-white">Fictional Demo Campus Address</dt>
                  <dd className="mt-0.5 text-slate-300">
                    {contact.address.line1}, {contact.address.line2}
                  </dd>
                  <dd className="mt-1 text-xs text-[#FBBF24]">
                    {contact.address.fictionalNote}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="font-medium text-white">Counselling Desk Hours</dt>
                  <dd className="mt-0.5 text-slate-300">{contact.counsellingHours}</dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delayMs={90} className="lg:col-span-7">
          <div className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] p-6 text-[#101B35] sm:p-8 lg:p-10">
            {submittedSnapshot ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3 rounded-xl border border-[#D97706]/35 bg-[#F4EFE6] p-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#101B35]">
                      Inputs Validated — Demo Mode Active
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      Because no backend API or email integration is connected to this
                      demonstration website, <strong>no enquiry has been transmitted</strong>.
                      For a live client deployment, this submit handler connects directly to
                      your CRM, webhook, or email service.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6DDD0] bg-white p-5">
                  <p className="text-xs font-semibold text-[#B45309]">
                    Validated Enquiry Summary (Local Preview Only)
                  </p>
                  <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Student Name</dt>
                      <dd className="mt-0.5 font-semibold text-[#101B35]">
                        {submittedSnapshot.studentName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Phone Number</dt>
                      <dd className="mt-0.5 font-mono font-medium text-[#101B35]">
                        {submittedSnapshot.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Selected Course</dt>
                      <dd className="mt-0.5 font-semibold text-[#101B35]">
                        {submittedSnapshot.course}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Contact Time</dt>
                      <dd className="mt-0.5 font-medium text-[#101B35]">
                        {submittedSnapshot.preferredTime}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={customWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#101B35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172648]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Send These Details via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#101B35]/25 bg-white px-5 py-3 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#F4EFE6]"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Reset Form</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-[#E6DDD0] pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-2xl font-medium text-[#101B35]">
                      Request Academic Counselling
                    </h3>
                    <DemoBadge tone="cream">Frontend Validation Demo</DemoBadge>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">
                    All fields are validated client-side. No data is stored or emailed unless a
                    backend endpoint is configured.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-sm font-semibold text-[#101B35]"
                    >
                      Student Name <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="studentName"
                      name="studentName"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g., Aarav Sharma"
                      value={formValues.studentName}
                      onChange={(e) => handleFieldChange('studentName', e.target.value)}
                      onBlur={() => handleBlur('studentName')}
                      aria-invalid={Boolean(errors.studentName)}
                      aria-describedby={errors.studentName ? 'studentName-error' : undefined}
                      className={`mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#101B35] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.studentName
                          ? 'border-red-600 focus:ring-red-600/20'
                          : 'border-[#DDD2C0] focus:border-[#101B35] focus:ring-[#101B35]/15'
                      }`}
                    />
                    {errors.studentName && (
                      <p
                        id="studentName-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#101B35]"
                    >
                      Parent or Student Phone <span className="text-[#B45309]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      placeholder="e.g., 98765 43210"
                      value={formValues.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : 'phone-help'}
                      className={`mt-2 block w-full rounded-lg border bg-white px-4 py-3 font-mono text-sm text-[#101B35] placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-600 focus:ring-red-600/20'
                          : 'border-[#DDD2C0] focus:border-[#101B35] focus:ring-[#101B35]/15'
                      }`}
                    />
                    {errors.phone ? (
                      <p
                        id="phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    ) : (
                      <p id="phone-help" className="mt-1.5 text-xs text-slate-500">
                        Accepts 10-digit Indian mobile numbers (with or without +91).
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="course"
                    className="block text-sm font-semibold text-[#101B35]"
                  >
                    Course Selection <span className="text-[#B45309]">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    required
                    value={formValues.course}
                    onChange={(e) => handleFieldChange('course', e.target.value)}
                    onBlur={() => handleBlur('course')}
                    aria-invalid={Boolean(errors.course)}
                    aria-describedby={errors.course ? 'course-error' : undefined}
                    className={`mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#101B35] focus:outline-none focus:ring-2 ${
                      errors.course
                        ? 'border-red-600 focus:ring-red-600/20'
                        : 'border-[#DDD2C0] focus:border-[#101B35] focus:ring-[#101B35]/15'
                    }`}
                  >
                    <option value="">Select a program track</option>
                    {coursesData.map((course) => (
                      <option key={course.id} value={course.title}>
                        {course.title} ({course.targetAudience})
                      </option>
                    ))}
                    <option value="General Academic Counselling">
                      Not sure yet — Need Academic Counselling
                    </option>
                  </select>
                  {errors.course && (
                    <p
                      id="course-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.course}</span>
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="block text-sm font-semibold text-[#101B35]">
                    Preferred Contact Time <span className="text-[#B45309]">*</span>
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {instituteConfig.enquiryForm.preferredContactTimes.map((slot) => {
                      const checked = formValues.preferredTime === slot;
                      return (
                        <label
                          key={slot}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-3 text-xs font-medium transition-colors sm:text-sm ${
                            checked
                              ? 'border-[#101B35] bg-[#101B35] text-white'
                              : 'border-[#DDD2C0] bg-white text-[#101B35] hover:border-[#101B35]/40'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredTime"
                            value={slot}
                            checked={checked}
                            onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
                            onBlur={() => handleBlur('preferredTime')}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              checked ? 'border-[#F59E0B]' : 'border-slate-400'
                            }`}
                          >
                            {checked && (
                              <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                            )}
                          </span>
                          <span>{slot}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.preferredTime && (
                    <p
                      id="preferredTime-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredTime}</span>
                    </p>
                  )}
                </fieldset>

                <div className="flex flex-col gap-3 border-t border-[#E6DDD0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#FBBF24] sm:text-base"
                  >
                    Submit Demo Enquiry
                  </button>
                  <p className="text-xs text-slate-500">
                    Frontend demo validation only — zero data stored.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
