// Shared by the browser form and the /api/contact serverless function.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact({ name = '', email = '', subject = '', message = '' }) {
  const e = {};
  if (name.trim().length < 2) e.name = 'Please enter your full name.';
  else if (name.length > 100) e.name = 'Name is too long.';
  if (!email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email.trim()) || email.length > 200) e.email = 'Please enter a valid email address.';
  if (subject.trim().length < 3) e.subject = 'Please add a short subject.';
  else if (subject.length > 150) e.subject = 'Subject is too long.';
  if (message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  else if (message.length > 5000) e.message = 'Message is too long (5000 characters max).';
  return e;
}
