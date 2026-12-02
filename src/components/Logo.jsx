/**
 * StaySphere logo: a stylised sphere with a horizon line, drawn as inline SVG.
 * Reused in the navbar and footer at different sizes.
 */
export default function Logo({ size = 36, light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer sphere */}
        <circle cx="24" cy="24" r="21" fill={light ? '#FAF6EC' : '#2F4F36'} />
        {/* Horizon curve inside the sphere */}
        <path
          d="M6.5 30c6-5.5 13-8.5 17.5-8.5S35.5 24.5 41.5 30"
          stroke={light ? '#2F4F36' : '#FAF6EC'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Sun */}
        <circle cx="17.5" cy="17.5" r="4" fill="#C96F42" />
        {/* Orbit ring */}
        <path
          d="M4 27.5c8.5 4.8 20 6.8 30.5 4.6 4.6-1 8.3-2.5 10.6-4.2"
          stroke="#C96F42"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
      <span
        className={`font-display font-semibold text-xl leading-none ${
          light ? 'text-cream-100' : 'text-forest-900'
        }`}
      >
        Stay<span className="text-terracotta-500">Sphere</span>
      </span>
    </span>
  );
}
