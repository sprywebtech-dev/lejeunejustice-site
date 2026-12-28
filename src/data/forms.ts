import type { Field } from '../components/ui/Form.astro';

/** Form names appear in the lead email and in D1. Keep them in sync with REQUIRED in worker/index.js. */
export const contactForm = {
  formName: 'Contact Us Form',
  fields: [
    { name: 'name', label: 'Name', placeholder: 'Name', required: true, autocomplete: 'name', half: true },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, autocomplete: 'email', half: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: 'Phone', autocomplete: 'tel', half: true },
    { name: 'subject', label: 'Subject', placeholder: 'Subject', required: true, half: true },
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell Us More...', required: true },
  ] satisfies Field[],
};
