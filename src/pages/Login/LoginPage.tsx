import loginBg from './assets/login-bg.png';
import { LoginForm } from './components/LoginForm';

export function LoginPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-12 text-white sm:px-6">
      <img
        src={loginBg}
        alt="Login Background"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(0,0,0,0.4)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1110px] flex-col items-center justify-between gap-12 lg:flex-row">
        <div className="max-w-lg text-center lg:text-left">
          <h1 className="font-['IBM_Plex_Sans'] font-semibold text-[32px] leading-[40px] tracking-[0.02em]">
            Welcome to the <br /> Crowd Management System
          </h1>
        </div>

        <LoginForm />
      </div>
    </main >
  );
}

export default LoginPage;
