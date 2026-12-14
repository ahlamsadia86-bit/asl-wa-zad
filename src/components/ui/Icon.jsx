const icons = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),

  store: (
    <>
      <path d="M3 9 5 3h14l2 6" />
      <path d="M3 9v3a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9Z" />
      <path d="M5 15v6h14v-6M10 21v-5h4v5" />
    </>
  ),

  wallet: (
    <>
      <rect x="3" y="5" width="18" height="15" rx="2" />
      <path d="M3 8V5l14-3v3" />
      <path d="M21 10h-6a3 3 0 0 0 0 6h6" />
      <circle cx="16" cy="13" r=".5" />
    </>
  ),

  basket: (
    <>
      <path d="m8 9 4-6 4 6" />
      <path d="M3 9h18l-3 12H6Z" />
      <path d="M9 13v4M15 13v4" />
    </>
  ),

  location: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),

  heart: (
    <path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1s-2 7 0 9l8 7 8-7c2-2 3-6 0-9Z" />
  ),

  delivery: (
    <>
      <path d="M2 4h13v13H2Z" />
      <path d="M15 9h4l3 4v4h-7" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),

  pickup: (
    <>
      <path d="m3 7 9-4 9 4-9 5Z" />
      <path d="M3 7v11l9 4 9-4V7M12 12v10" />
    </>
  ),

  external: (
    <>
      <path d="M13 3h8v8M21 3 10 14" />
      <path d="M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    </>
  ),

  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),

  evidence: (
    <>
      <path d="M5 3h10l4 4v14H5Z" />
      <path d="M14 3v5h5M8 14l3 3 5-6" />
    </>
  ),

  calculator: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M8 6h8v3H8Z" />
      <path d="M9 13h.01M15 13h.01M9 17h.01M15 17h.01" />
    </>
  ),

  dates: (
    <>
      <path d="M12 21c1-5 1-9 0-13M12 8C8 4 4 5 2 9c4-1 7 0 10-1M12 8c4-4 8-3 10 1-4-1-7 0-10-1M12 8c-2-4-1-6 0-7 2 2 3 5 0 7" />
      <path d="M12 8c-5 1-7 4-7 7 3-3 5-4 7-7M12 8c5 1 7 4 7 7-3-3-5-4-7-7M8 21h8" />
    </>
  ),
  honey: (
    <>
      <rect x="7" y="3" width="10" height="4" rx="1" />
      <path d="M8 7v2l-2 3v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7l-2-3V7" />
      <path d="M12 11c-1 2-2.5 3-2.5 4.5a2.5 2.5 0 0 0 5 0C14.5 14 13 13 12 11Z" />
    </>
  ),
  sweets: (
    <>
      <path d="M21 12a9 9 0 1 1-9-9 4 4 0 0 0 5 5 4 4 0 0 0 4 4Z" />
      <circle cx="8" cy="9" r=".65" />
      <circle cx="9" cy="16" r=".65" />
      <circle cx="15" cy="15" r=".65" />
    </>
  ),
  coffee: (
    <>
      <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 11h2a2 2 0 0 1 0 4h-2M3 22h16M8 3v3M12 2v4" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
};

export default function Icon({ name, size = 20, className = "" }) {
  const content = icons[name];

  if (!content) return null;

  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  );
}
