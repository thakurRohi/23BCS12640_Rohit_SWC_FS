import React, { useState } from 'react';

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validatePassword(value) {
  return value.length >= 8 && /[!@#$%^&*(),.?":{}|<>]/.test(value);
}

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailIsValid = validateEmail(email);
  const passwordIsValid = validatePassword(password);
  const formIsValid = emailIsValid && passwordIsValid;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (!formIsValid) return;
    alert('Authentication flow simulated successfully.');
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200">
        <h1 className="text-3xl font-semibold text-slate-900">Secure Sign In</h1>
        <p className="mt-2 text-slate-600">Controlled authentication form with validation before submit.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubmitted(false);
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none"
              placeholder="you@example.com"
            />
            <p className={`mt-2 text-sm ${emailIsValid ? 'text-emerald-600' : 'text-rose-600'}`}>
              {email.length === 0 ? 'Enter a valid email address.' : emailIsValid ? 'Email format looks good.' : 'Email must be valid.'}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setSubmitted(false);
              }}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none"
              placeholder="Enter a strong password"
            />
            <p className={`mt-2 text-sm ${passwordIsValid ? 'text-emerald-600' : 'text-rose-600'}`}>
              {password.length === 0
                ? 'Password must be 8+ characters with a special character.'
                : passwordIsValid
                ? 'Password strength is good.'
                : 'Use 8+ chars and include at least one special symbol.'}
            </p>
          </div>

          <button
            type="submit"
            disabled={!formIsValid}
            className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold text-white transition ${
              formIsValid ? 'bg-sky-600 hover:bg-sky-700' : 'cursor-not-allowed bg-slate-300 text-slate-500'
            }`}
          >
            Sign In
          </button>

          {submitted && formIsValid && (
            <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-900 ring-1 ring-emerald-200">
              Form submitted successfully.
            </div>
          )}
          {submitted && !formIsValid && (
            <div className="rounded-2xl bg-rose-50 p-4 text-rose-900 ring-1 ring-rose-200">
              Please fix the highlighted validation issues before continuing.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
