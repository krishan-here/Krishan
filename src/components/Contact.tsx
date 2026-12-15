import { useState, type FormEvent } from 'react';
import { personal } from '../data/portfolio';

type FormStatus = {
  type: 'success' | 'error' | 'idle';
  message: string;
};

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function Contact() {
  const [status, setStatus] = useState<FormStatus>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const web3FormsAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get('website')) {
      setStatus({ type: 'error', message: 'Please try again.' });
      return;
    }

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const details = String(formData.get('details') ?? '').trim();

    if (!name || !email || !details) {
      setStatus({
        type: 'error',
        message: 'Please complete all required fields.',
      });
      return;
    }

    setStatus({ type: 'idle', message: '' });

    if (web3FormsAccessKey) {
      setIsSubmitting(true);
      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsAccessKey,
            subject: `Project enquiry from ${name}`,
            from_name: name,
            name: name,
            email: email,
            message: details,
          }),
        });

        const result: unknown = await response.json();
        if (
          !response.ok ||
          typeof result !== 'object' ||
          result === null ||
          !('success' in result) ||
          result.success !== true
        ) {
          throw new Error('Submission failed');
        }

        form.reset();
        setStatus({
          type: 'success',
          message: 'Thanks — your message has been sent.',
        });
      } catch {
        setStatus({
          type: 'error',
          message:
            'The form could not be submitted. Please email me directly instead.',
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject details:\n${details}`,
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      message:
        'Your email app should now be open with the message prepared. If it did not open, use the direct email link.',
    });
  };

  return (
    <section
      className='contact-section'
      id='contact'>
      <div className='contact-inner'>
        <div className='contact-copy'>
          <p className='section-kicker'>Contact</p>
          <h2>Have a project in mind?</h2>
          <p>
            Tell me what you&apos;re looking to build or improve. Share a few
            details and I&apos;ll get back to you.
          </p>
          <a
            className='email-link'
            href={`mailto:${personal.email}`}>
            {personal.email}
          </a>
          <div className='contact-socials'>
            <a
              href={personal.linkedin}
              target='_blank'
              rel='noreferrer'>
              LinkedIn <span aria-hidden='true'>↗</span>
            </a>
            <a
              href={personal.github}
              target='_blank'
              rel='noreferrer'>
              GitHub <span aria-hidden='true'>↗</span>
            </a>
          </div>
          {/* <p className="placeholder-note">
            Personal details and social URLs are placeholders until confirmed.
          </p> */}
        </div>

        <form
          className='contact-form'
          onSubmit={handleSubmit}
          noValidate>
          <div className='form-field'>
            <label htmlFor='name'>Name</label>
            <input
              id='name'
              name='name'
              type='text'
              autoComplete='name'
              required
            />
          </div>
          <div className='form-field'>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              name='email'
              type='email'
              autoComplete='email'
              required
            />
          </div>
          <div className='form-field'>
            <label htmlFor='details'>Project details</label>
            <textarea
              id='details'
              name='details'
              rows={5}
              required
              placeholder='A little about the project, goals, or challenge...'
            />
          </div>
          <div
            className='honeypot'
            aria-hidden='true'>
            <label htmlFor='website'>Website</label>
            <input
              id='website'
              name='website'
              type='text'
              tabIndex={-1}
              autoComplete='off'
            />
          </div>
          <button
            className='button form-submit'
            type='submit'
            disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Project Details'}
          </button>
          <p
            className={`form-status ${status.type}`}
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live='polite'>
            {status.message}
          </p>
          <p className='form-note'>
            {web3FormsAccessKey
              ? 'Submit sends your project details securely through Web3Forms.'
              : 'Submit prepares a project enquiry in your email app.'}
          </p>
        </form>
      </div>
    </section>
  );
}
