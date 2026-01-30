// app/auth/login/page.tsx

import { redirect } from 'next/navigation';

export default function LoginPage() {
  // Check if bypass auth is enabled and redirect to dashboard
  if (process.env.NEXT_PUBLIC_BYPASS_AUTH === 'true') {
    redirect('/dashboard');
  }

  // ... rest of your login page content ...

  return (
    <div>
      {/* Your login form here */}
      <h1>Login Page</h1>
    </div>
  );
}