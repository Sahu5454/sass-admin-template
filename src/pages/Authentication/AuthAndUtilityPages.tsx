import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock, Mail, Wrench } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Avatar } from '../../components/Common/Avatar';
import { useTheme } from '../../context/ThemeContext';
import { BrandLogoMark } from '../../components/Sidebar/Sidebar';

const AuthShell: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({
  title,
  subtitle,
  children,
}) => (
  <div className="flex min-h-screen items-center justify-center px-4 py-12">
    <div className="w-full max-w-md">
      <div className="skote-card overflow-hidden">
        <div className="flex items-center justify-between bg-[#556ee6]/15 px-6 py-6">
          <div>
            <h1 className="text-[17px] font-bold text-[#556ee6]">{title}</h1>
            <p className="mt-1 text-[13px] text-[#556ee6]/80">{subtitle}</p>
          </div>
          <BrandLogoMark className="h-10 w-10" />
        </div>
        <div className="p-6">{children}</div>
      </div>
      <div className="mt-5 text-center text-[12.5px] text-[#74788d]">
        <Link to="/" className="font-medium text-[#556ee6] hover:underline">
          ← Back to Velora Dashboard
        </Link>
      </div>
    </div>
  </div>
);

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useTheme();
  const [email, setEmail] = useState('himanshu@rudrainnovative.in');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Signed In', 'Welcome back, Himanshu!', 'success');
    navigate('/');
  };

  return (
    <AuthShell title="Welcome Back !" subtitle="Sign in to Rudra Innovative workspace.">
      <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
        <div>
          <label className="block font-medium">Email / Username</label>
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <div>
          <label className="block font-medium">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="accent-[#556ee6]" /> Remember me
          </label>
          <Link to="/auth/recover-password" className="text-[#556ee6] hover:underline">
            Forgot password?
          </Link>
        </div>
        <button type="submit" className="w-full rounded-md bg-[#556ee6] py-2.5 font-semibold text-white hover:bg-[#485ec4]">
          Log In
        </button>
        <p className="text-center text-[12.5px] text-[#74788d]">
          Don't have an account?{' '}
          <Link to="/auth/register" className="font-semibold text-[#556ee6] hover:underline">
            Signup now
          </Link>
        </p>
      </form>
    </AuthShell>
  );
};

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <AuthShell title="Free Register" subtitle="Get your free Velora account now.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addToast('Account Created', `Welcome ${name}!`, 'success');
          navigate('/');
        }}
        className="space-y-4 text-[13px]"
      >
        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <div>
          <label className="block font-medium">Username</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter username"
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <div>
          <label className="block font-medium">Password</label>
          <input
            type="password"
            required
            placeholder="Create password"
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <button type="submit" className="w-full rounded-md bg-[#556ee6] py-2.5 font-semibold text-white hover:bg-[#485ec4]">
          Register
        </button>
      </form>
    </AuthShell>
  );
};

export const RecoverPasswordPage: React.FC = () => {
  const { addToast } = useTheme();
  const [email, setEmail] = useState('');

  return (
    <AuthShell title="Reset Password" subtitle="Reset password with Velora.">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addToast('Reset Link Sent', `Recovery instructions sent to ${email}.`, 'info');
        }}
        className="space-y-4 text-[13px]"
      >
        <div className="rounded-md bg-[#34c38f]/15 p-3 text-[12.5px] text-[#229a6f]">
          Enter your Email and instructions will be sent to you!
        </div>
        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
        <button type="submit" className="w-full rounded-md bg-[#556ee6] py-2.5 font-semibold text-white hover:bg-[#485ec4]">
          Reset
        </button>
      </form>
    </AuthShell>
  );
};

export const LockScreenPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile } = useTheme();
  return (
    <AuthShell title="Lock Screen" subtitle="Enter your password to unlock the screen!">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/');
        }}
        className="space-y-4 text-center text-[13px]"
      >
        <div className="flex flex-col items-center">
          <Avatar src={userProfile.avatar} name={userProfile.name} size="lg" />
          <p className="mt-2 font-semibold">{userProfile.name}</p>
        </div>
        <div className="text-start">
          <label className="block font-medium">Password</label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#74788d]" />
            <input
              type="password"
              required
              placeholder="Enter password"
              className="w-full rounded-md border border-[#ced4da] py-2 pl-9 pr-3 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
        </div>
        <button type="submit" className="w-full rounded-md bg-[#556ee6] py-2.5 font-semibold text-white hover:bg-[#485ec4]">
          Unlock
        </button>
      </form>
    </AuthShell>
  );
};

export const ConfirmEmailPage: React.FC = () => (
  <AuthShell title="Confirm Email" subtitle="Verify your email address">
    <div className="space-y-4 text-center text-[13px]">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#34c38f]/15 text-[#34c38f]">
        <Mail className="h-7 w-7" />
      </div>
      <h2 className="text-[16px] font-semibold">Success !</h2>
      <p className="text-[#74788d]">
        Your email address has been verified. You can now access all workspace features.
      </p>
      <Link to="/" className="inline-block rounded-md bg-[#556ee6] px-6 py-2.5 font-semibold text-white">
        Back to Dashboard
      </Link>
    </div>
  </AuthShell>
);

export const StarterPage: React.FC = () => (
  <div className="space-y-6">
    <Breadcrumb title="Starter Page" breadcrumbItem="Starter Page" parentTitle="Utility" />
    <div className="skote-card p-8 text-center">
      <CheckCircle2 className="mx-auto h-10 w-10 text-[#556ee6]" />
      <h2 className="mt-3 text-[18px] font-semibold">Blank Starter Canvas</h2>
      <p className="mx-auto mt-2 max-w-md text-[13px] text-[#74788d]">
        Clean layout boilerplate ready for custom modules with full Light, Dark, and RTL support.
      </p>
    </div>
  </div>
);

export const MaintenancePage: React.FC = () => (
  <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#556ee6]/15 text-[#556ee6]">
      <Wrench className="h-8 w-8" />
    </div>
    <h1 className="mt-5 text-[24px] font-bold">Site is Under Maintenance</h1>
    <p className="mt-2 max-w-md text-[13.5px] text-[#74788d]">
      We are upgrading core analytics services. Everything will be back online shortly.
    </p>
    <Link to="/" className="mt-6 rounded-md bg-[#556ee6] px-5 py-2.5 text-[13px] font-semibold text-white">
      Return to Dashboard
    </Link>
  </div>
);

export const ComingSoonPage: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(432100);
  useEffect(() => {
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <BrandLogoMark className="h-12 w-12" />
      <h1 className="mt-5 text-[26px] font-bold">Rudra Innovative · Launching Soon</h1>
      <p className="mt-2 text-[13.5px] text-[#74788d]">New release built by Himanshu — rolling out shortly.</p>
      <div className="mt-6 grid grid-cols-4 gap-3">
        {[
          { label: 'Days', val: days },
          { label: 'Hours', val: hours },
          { label: 'Minutes', val: mins },
          { label: 'Seconds', val: secs },
        ].map((box) => (
          <div key={box.label} className="skote-card w-20 p-3">
            <div className="text-[22px] font-bold text-[#556ee6] tabular-nums">{String(box.val).padStart(2, '0')}</div>
            <div className="text-[11px] text-[#74788d]">{box.label}</div>
          </div>
        ))}
      </div>
      <Link to="/" className="mt-8 rounded-md bg-[#556ee6] px-5 py-2.5 text-[13px] font-semibold text-white">
        Back to Dashboard
      </Link>
    </div>
  );
};

export const ErrorPage: React.FC<{ code: '404' | '500' }> = ({ code }) => (
  <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
    <AlertTriangle className="h-12 w-12 text-[#f1b44c]" />
    <h1 className="mt-4 text-[54px] font-bold leading-none text-[#495057] tabular-nums dark:text-[#eff2f7]">{code}</h1>
    <p className="mt-2 text-[16px] font-semibold uppercase tracking-wide">
      {code === '404' ? 'Sorry, page not found' : 'Internal Server Error'}
    </p>
    <p className="mt-1 text-[13px] text-[#74788d]">
      {code === '404' ? 'The requested workspace route could not be located.' : 'An unexpected server state occurred.'}
    </p>
    <Link to="/" className="mt-6 rounded-md bg-[#556ee6] px-5 py-2.5 text-[13px] font-semibold text-white">
      Back to Dashboard
    </Link>
  </div>
);
