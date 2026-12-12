import React from 'react';

export function NextearnLogoMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 25V7h3.8l9.4 11.9V7h3.8v18h-3.6L11.3 12.8V25H7.5z"
        fill="url(#nextearnLogoGrad)"
      />
      <defs>
        <linearGradient id="nextearnLogoGrad" x1="7" y1="7" x2="25" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34f596" />
          <stop offset="1" stopColor="#0fd16c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GradCapIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 4L2 9.2L12 14.4L22 9.2L12 4Z" fill="#22e882" />
      <path
        d="M6 12.5V16.8C6 18.2 8.7 19.6 12 19.6C15.3 19.6 18 18.2 18 16.8V12.5L12 15.6L6 12.5Z"
        fill="#16c96c"
      />
      <path d="M20 10.5V16" stroke="#22e882" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="20" cy="16.8" r="1.1" fill="#22e882" />
    </svg>
  );
}

export function BookFeatureIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 5.5C3.5 4.7 4.2 4.1 5 4.3C7.2 4.8 9.6 5.8 11.4 7.1V19.2C9.5 18.1 7.1 17.3 4.8 17C4.1 16.9 3.5 16.3 3.5 15.6V5.5Z"
        fill="#24ea85"
      />
      <path
        d="M20.5 5.5C20.5 4.7 19.8 4.1 19 4.3C16.8 4.8 14.4 5.8 12.6 7.1V19.2C14.5 18.1 16.9 17.3 19.2 17C19.9 16.9 20.5 16.3 20.5 15.6V5.5Z"
        fill="#15c86b"
      />
    </svg>
  );
}

export function VideoLessonIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="12.5" rx="2.2" stroke="#24ea85" strokeWidth="2" />
      <path d="M10.2 8.4L15.2 10.8L10.2 13.2V8.4Z" fill="#24ea85" />
      <path d="M8.5 20H15.5M12 17V20" stroke="#24ea85" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CertificateSealIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3L14.2 4.3L16.7 4.1L17.8 6.4L20 7.7L19.8 10.2L21.1 12.4L19.6 14.5L19.8 17L17.5 18.1L16.2 20.2L13.7 19.8L12 21L10.3 19.8L7.8 20.2L6.5 18.1L4.2 17L4.4 14.5L2.9 12.4L4.2 10.2L4 7.7L6.2 6.4L7.3 4.1L9.8 4.3L12 3Z"
        fill="#24ea85"
      />
      <path d="M8.5 16.5L7 22L10.5 20.2L12 22L13.5 20.2L17 22L15.5 16.5" fill="#13b862" />
      <path
        d="M9.2 11.7L11.1 13.6L15.1 9.6"
        stroke="#032919"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeadsetSupportIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 12.5V11.5C4.5 7.36 7.86 4 12 4C16.14 4 19.5 7.36 19.5 11.5V12.5"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect x="3.5" y="11" width="3.5" height="6" rx="1.75" fill="#ffffff" />
      <rect x="17" y="11" width="3.5" height="6" rx="1.75" fill="#ffffff" />
      <path
        d="M19 17V18C19 19.38 17.88 20.5 16.5 20.5H13.5"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="20.5" r="1.2" fill="#ffffff" />
    </svg>
  );
}

export function TelegramPlaneIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20.665 4.417L3.168 11.164C1.974 11.643 1.981 12.31 2.95 12.607L7.442 14.009L17.835 7.452C18.326 7.153 18.775 7.314 18.406 7.642L9.985 15.241L9.675 19.873C10.129 19.873 10.33 19.665 10.584 19.42L12.766 17.298L17.305 20.651C18.141 21.112 18.742 20.875 18.951 19.876L21.93 5.838C22.235 4.614 21.463 4.06 20.665 4.417Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function YouTubePlayIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#ffffff" />
      <path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="#dc2626" />
    </svg>
  );
}
