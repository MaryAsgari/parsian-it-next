'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { adminLoginAction } from '@/actions/admin-auth';

export default function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await adminLoginAction(password);
      if (result.ok === false) {
        setError(result.error);
        return;
      }
      router.push('/admin/reviews/');
      router.refresh();
    });
  };

  return (
    <form className="admin-login-form card" onSubmit={handleSubmit} dir="rtl">
      <h1>ورود ادمین</h1>
      <label>
        <span>رمز عبور</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
      {error ? <p className="admin-login-form__error">{error}</p> : null}
      <button type="submit" className="btn-primary" disabled={pending}>
        {pending ? 'در حال ورود…' : 'ورود'}
      </button>
    </form>
  );
}
