const BRANDS: Record<string, { color: string; path: React.ReactNode }> = {
  Swiggy: {
    color: "#FC8019",
    path: (
      <path
        d="M6 9h12l-1 9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 9Z M9 9a3 3 0 0 1 6 0"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  Zomato: {
    color: "#E23744",
    path: (
      <path
        d="M8 4v6a2 2 0 0 0 2 2v8 M8 4v5 M10 4v5 M16 4c-1.5 0-2 2-2 4s.5 5 2 5v7"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    ),
  },
  MagicPin: {
    color: "#E6007A",
    path: (
      <path
        d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10Z M12 13.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  District: {
    color: "#5B2A86",
    path: (
      <path
        d="M4 21V9l8-5 8 5v12 M4 21h16 M10 21v-6h4v6"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
    ),
  },
  EazyDiner: {
    color: "#C1272D",
    path: (
      <path
        d="M6 3v8a2 2 0 0 0 4 0V3 M8 11v10 M17 3c-2 2-2 5-2 7a2 2 0 0 0 4 0V3 M17 10v11"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    ),
  },
};

export function OrderIcon({ name }: { name: string }) {
  const brandKey = Object.keys(BRANDS).find((key) => name.includes(key));
  const brand = brandKey ? BRANDS[brandKey] : undefined;
  if (!brand) return null;

  return (
    <span
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: brand.color }}
      aria-hidden="true"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        {brand.path}
      </svg>
    </span>
  );
}
