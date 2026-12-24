'use client';
import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

type HeroFormData = { name: string; mobile: string; class: string; subject: string };
type FieldErrors = Partial<Record<keyof HeroFormData, string>>;
const emptyForm: HeroFormData = { name: '', mobile: '', class: '', subject: '' };

function validateForm(data: HeroFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (data.name.trim().length < 2) errors.name = 'Enter the student’s name.';
  if (!/^\d{10}$/.test(data.mobile.trim())) errors.mobile = 'Enter a 10-digit mobile number.';
  if (!data.class) errors.class = 'Select a class.';
  if (!data.subject) errors.subject = 'Select a subject.';
  return errors;
}

export default function HeroSection() {
  const enquiryDialog = useRef<HTMLDialogElement>(null);
  const enquiryTrigger = useRef<HTMLButtonElement>(null);
  const [formData, setFormData] = useState<HeroFormData>(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submissionSucceeded, setSubmissionSucceeded] = useState(false);

  const handleChange =
    (field: keyof HeroFormData) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFormData((previous) => ({ ...previous, [field]: event.target.value }));
      setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
      setStatusMessage(null);
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const errors = validateForm(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      document.getElementById(`hero-${Object.keys(errors)[0]}`)?.focus();
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);
    setSubmissionSucceeded(false);
    try {
      const response = await fetch('/api/hero-submission', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          mobile: formData.mobile.trim(),
          class: formData.class,
          subject: formData.subject,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.success) throw new Error(typeof payload.error === 'string' ? payload.error : 'Unable to send your request right now. Please try again.');
      setSubmissionSucceeded(true);
      setStatusMessage('Thank you. Our team will contact you soon.');
      setFormData(emptyForm);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Unable to send your request right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="home" className="section hero-section rw-hero hero-v2" aria-labelledby="hero-heading">
        <div className="container hero-content hero-v2__content">
          <div className="hero-v2__copy">
            <p className="hero-v2__brand">Vidya Bhumi</p>
            <h1 id="hero-heading" className="hero-v2__title">
              Building Thinkers, <span>Not Just Toppers</span>
            </h1>
            <p className="hero-v2__lead">
              Learn the concepts, practise with purpose, and approach exams with confidence.
            </p>
            <button
              ref={enquiryTrigger}
              className="hero-v2__cta"
              type="button"
              onClick={() => enquiryDialog.current?.showModal()}
              aria-haspopup="dialog"
              aria-controls="enquiry-dialog"
            >
              Request a call <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="hero-v2__visual">
            <Image
              src="/images/welcome-removebg-preview.png"
              alt="Student mascot holding a book and science flask"
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
              priority
              className="hero-v2__mascot"
            />
          </div>
        </div>
      </section>

      <dialog
        id="enquiry-dialog"
        ref={enquiryDialog}
        className="hero-v2__dialog"
        aria-labelledby="enquiry-heading"
        aria-describedby="enquiry-description"
        onClose={() => enquiryTrigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) enquiryDialog.current?.close();
        }}
      >
        <div className="hero-v2__dialog-content">
          <button
            className="hero-v2__close"
            type="button"
            aria-label="Close enquiry form"
            onClick={() => enquiryDialog.current?.close()}
          >
            <X size={21} aria-hidden="true" />
          </button>
          <p className="hero-v2__dialog-eyebrow">Speak with our team</p>
          <h2 id="enquiry-heading">Find the right course</h2>
          <p id="enquiry-description" className="hero-v2__dialog-description">
            Tell us a little about the student. We’ll call to discuss the next step.
          </p>
          <form className="hero-v2__form" onSubmit={handleSubmit} noValidate>
            <div className="hero-v2__field">
              <label htmlFor="hero-name">Student’s name</label>
              <input
                id="hero-name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'hero-name-error' : undefined}
                maxLength={80}
              />
              {fieldErrors.name && <span id="hero-name-error" className="hero-v2__error">{fieldErrors.name}</span>}
            </div>
            <div className="hero-v2__field">
              <label htmlFor="hero-mobile">Mobile number</label>
              <input
                id="hero-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10-digit mobile number"
                value={formData.mobile}
                onChange={handleChange('mobile')}
                aria-invalid={Boolean(fieldErrors.mobile)}
                aria-describedby={fieldErrors.mobile ? 'hero-mobile-error' : undefined}
                maxLength={10}
              />
              {fieldErrors.mobile && <span id="hero-mobile-error" className="hero-v2__error">{fieldErrors.mobile}</span>}
            </div>
            <div className="hero-v2__field-row">
              <div className="hero-v2__field">
                <label htmlFor="hero-class">Class</label>
                <select
                  id="hero-class"
                  value={formData.class}
                  onChange={handleChange('class')}
                  aria-invalid={Boolean(fieldErrors.class)}
                  aria-describedby={fieldErrors.class ? 'hero-class-error' : undefined}
                >
                  <option value="">Select class</option>
                  <option value="5">5th Grade</option>
                  <option value="6">6th Grade</option>
                  <option value="7">7th Grade</option>
                  <option value="8">8th Grade</option>
                  <option value="9">9th Grade</option>
                  <option value="10">10th Grade</option>
                  <option value="11">11th Grade</option>
                  <option value="12">12th Grade</option>
                  <option value="jee">JEE Aspirant</option>
                  <option value="neet">NEET Aspirant</option>
                </select>
                {fieldErrors.class && <span id="hero-class-error" className="hero-v2__error">{fieldErrors.class}</span>}
              </div>
              <div className="hero-v2__field">
                <label htmlFor="hero-subject">Subject</label>
                <select
                  id="hero-subject"
                  value={formData.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'hero-subject-error' : undefined}
                >
                  <option value="">Select subject</option>
                  <option value="math">Mathematics</option>
                  <option value="biology">Biology</option>
                  <option value="physics">Physics</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="accountancy">Accountancy</option>
                </select>
                {fieldErrors.subject && <span id="hero-subject-error" className="hero-v2__error">{fieldErrors.subject}</span>}
              </div>
            </div>
            <button type="submit" className="hero-v2__submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending request…' : 'Request a call'}
            </button>
            <p className="hero-v2__privacy">We’ll use your details only to respond to this enquiry.</p>
            {statusMessage && (
              <p className={`hero-v2__status ${submissionSucceeded ? 'hero-v2__status--success' : ''}`} role={submissionSucceeded ? 'status' : 'alert'}>
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </dialog>
    </>
  );
}
