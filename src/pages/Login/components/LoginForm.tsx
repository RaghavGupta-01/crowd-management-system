import { useState, type SubmitEvent } from 'react';
import type { LoginRequest } from '../../../types/auth';
import { validateLogin } from '../../../utils/authValidation';
import loginCardBg from '../assets/login-card-bg.svg';
import kloudspotLogo from '../assets/kloudspot-logo.svg';

export interface LoginFormProps {
  onSubmit?: (values: LoginRequest) => Promise<void> | void;
  isLoading?: boolean;
  error?: string | null;
}

export function LoginForm({
  onSubmit,
  isLoading = false,
  error = null,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { normalizedEmail, emailError, passwordError, isValid } = validateLogin({
    email,
    password,
  });

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!isValid || !onSubmit) return;

    await onSubmit({
      email: normalizedEmail,
      password,
    });
  };

  return (
    <div className="min-h-[326px] w-[360px] overflow-hidden rounded-[8px] bg-white shadow-2xl">
      <div className="relative flex h-[110px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e4245] via-[#135356] to-[#0b3538]">
        <img
          src={loginCardBg}
          alt="login-card-bg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <img
          src={kloudspotLogo}
          alt="kloudspot-logo"
          className="relative z-10 h-8 w-auto"
        />
      </div>

      <div className="flex min-h-[216px] w-[360px] flex-col gap-[16px] p-[24px]">
        <form
          id="login-form"
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-[110px] w-[312px] flex-col gap-[16px]"
        >
          <div className="space-y-1">
            <div className="relative h-[47px] w-full">
              <label
                htmlFor="login-email"
                className="absolute -top-[12px] left-2.5 z-10 h-[24px] min-w-[40px] bg-white px-1 font-['IBM_Plex_Sans'] text-[12px] font-medium leading-[24px] tracking-[-0.44px] text-[rgba(13,13,13,0.9)] opacity-[0.64]"
              >
                Log In *
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={submitted && Boolean(emailError)}
                aria-describedby={
                  submitted && emailError ? 'login-email-error' : undefined
                }
                placeholder="Email"
                disabled={isLoading}
                className="h-full w-full rounded-[4px] border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#009698] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
            {submitted && emailError && (
              <p id="login-email-error" className="text-xs text-rose-600">
                {emailError}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <div className="relative h-[47px] w-full">
              <label
                htmlFor="login-password"
                className="absolute -top-[12px] left-2.5 z-10 h-[24px] min-w-[40px] bg-white px-1 font-['IBM_Plex_Sans'] text-[12px] font-medium leading-[24px] tracking-[-0.44px] text-[rgba(13,13,13,0.9)] opacity-[0.64]"
              >
                Password *
              </label>
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={submitted && Boolean(passwordError)}
                aria-describedby={
                  submitted && passwordError
                    ? 'login-password-error'
                    : undefined
                }
                placeholder="••••••••••"
                disabled={isLoading}
                className="h-full w-full rounded-[4px] border border-slate-300 bg-white pr-10 pl-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#009698] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-700 transition hover:text-slate-950 focus:outline-none cursor-pointer"
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                  />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.99991 5.20801C12.1419 5.20801 13.978 6.15119 15.3993 7.26074C16.8218 8.37128 17.8736 9.68298 18.4618 10.5078C18.4764 10.5282 18.4918 10.5486 18.5067 10.5693C18.7177 10.8627 18.9579 11.1985 18.9579 11.667C18.9578 12.1353 18.7177 12.4703 18.5067 12.7637C18.4918 12.7845 18.4764 12.8048 18.4618 12.8252C17.8736 13.65 16.822 14.9616 15.3993 16.0723C13.978 17.1819 12.142 18.125 9.99991 18.125C7.85783 18.125 6.02184 17.1819 4.60049 16.0723C3.17785 14.9616 2.12621 13.65 1.53799 12.8252C1.52344 12.8048 1.50802 12.7845 1.49307 12.7637C1.28218 12.4704 1.04201 12.1353 1.0419 11.667C1.0419 11.1985 1.28211 10.8627 1.49307 10.5693C1.50801 10.5486 1.52345 10.5282 1.53799 10.5078C2.12623 9.68299 3.17794 8.37131 4.60049 7.26074C6.02182 6.15117 7.85791 5.20803 9.99991 5.20801ZM9.99991 6.45801C8.23439 6.45803 6.66279 7.23608 5.36905 8.24609C4.0768 9.25499 3.10574 10.462 2.55557 11.2334C2.4196 11.4241 2.35494 11.5176 2.31631 11.5918C2.29177 11.639 2.29183 11.6524 2.2919 11.665V11.6689C2.29183 11.6815 2.29197 11.6944 2.31631 11.7412C2.35493 11.8154 2.41947 11.9088 2.55557 12.0996C3.10569 12.871 4.07676 14.078 5.36905 15.0869C6.66279 16.0969 8.23439 16.875 9.99991 16.875C11.7655 16.875 13.337 16.0969 14.6308 15.0869C15.9231 14.078 16.8941 12.871 17.4442 12.0996C17.5803 11.9088 17.6449 11.8154 17.6835 11.7412C17.7079 11.6944 17.708 11.6815 17.7079 11.6689V11.665C17.708 11.6524 17.708 11.639 17.6835 11.5918C17.6449 11.5177 17.5802 11.424 17.4442 11.2334C16.8941 10.4619 15.923 9.25497 14.6308 8.24609C13.337 7.23607 11.7655 6.45801 9.99991 6.45801ZM9.99991 8.54199C11.7258 8.54199 13.1249 9.9411 13.1249 11.667C13.1247 13.3927 11.7257 14.792 9.99991 14.792C8.27416 14.792 6.87508 13.3927 6.87491 11.667C6.87491 9.94113 8.27405 8.54203 9.99991 8.54199ZM9.99991 9.79199C8.96441 9.79203 8.12491 10.6315 8.12491 11.667C8.12508 12.7024 8.96452 13.542 9.99991 13.542C11.0353 13.542 11.8747 12.7024 11.8749 11.667C11.8749 10.6315 11.0354 9.79199 9.99991 9.79199ZM9.99991 1.875C12.483 1.875 14.6924 2.99486 16.248 4.06934C17.0315 4.61059 17.6652 5.1507 18.1034 5.55664C18.3228 5.75989 18.4936 5.93098 18.6112 6.05176C18.6699 6.11193 18.7156 6.15967 18.747 6.19336C18.7627 6.21022 18.7755 6.22397 18.7841 6.2334L18.7939 6.24414L18.7968 6.24805L18.7987 6.24902C18.7987 6.24937 18.7894 6.25828 18.3329 6.66699L18.7987 6.25C19.0289 6.50714 19.007 6.90158 18.7499 7.13184C18.4929 7.36198 18.0984 7.34075 17.8681 7.08398L17.8671 7.08301L17.8612 7.07617C17.8554 7.06983 17.8456 7.05956 17.8329 7.0459C17.8075 7.01861 17.7686 6.97713 17.7167 6.92383C17.6124 6.8168 17.4559 6.66183 17.2538 6.47461C16.8487 6.09936 16.2613 5.59797 15.537 5.09766C14.0765 4.08884 12.1191 3.125 9.99991 3.125C7.88068 3.12502 5.92331 4.08883 4.4628 5.09766C3.73848 5.59797 3.1511 6.09936 2.746 6.47461C2.54394 6.6618 2.38738 6.81681 2.28311 6.92383C2.23117 6.97714 2.19233 7.01862 2.1669 7.0459C2.15417 7.05956 2.14437 7.06983 2.13858 7.07617L2.13272 7.08301V7.08398C1.90241 7.34077 1.50693 7.36198 1.24991 7.13184C0.992906 6.90159 0.970966 6.50712 1.20108 6.25L1.20303 6.24805L1.20596 6.24414L1.21573 6.2334C1.22434 6.22397 1.23712 6.21022 1.25284 6.19336C1.28426 6.15966 1.32992 6.11197 1.38858 6.05176C1.50626 5.93098 1.67694 5.75992 1.89639 5.55664C2.33461 5.15071 2.96832 4.61059 3.75186 4.06934C5.30739 2.99487 7.51686 1.87502 9.99991 1.875Z" fill="#161616" />
                </svg>
              )}
            </button>
            </div>
            {submitted && passwordError && (
              <p id="login-password-error" className="text-xs text-rose-600">
                {passwordError}
              </p>
            )}
          </div>
        </form>

        {error && (
          <p role="alert" className="text-xs font-medium text-rose-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          form="login-form"
          disabled={isLoading}
          className="flex h-[42px] w-[312px] cursor-pointer items-center justify-center gap-[16px] rounded-[8px] bg-[rgba(0,148,144,1)] px-[20px] py-[10px] text-center align-middle font-['IBM_Plex_Sans'] text-[16px] font-normal leading-[16px] tracking-[0.44px] capitalize text-white transition hover:bg-[rgba(0,132,128,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(0,148,144,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? 'Logging in...' : 'login'}
        </button>
      </div>
    </div>
  );
}
