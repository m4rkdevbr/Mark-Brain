type AvatarProps = {
  name?: string | null;
  src?: string | null;
  className?: string;
};

function initials(name?: string | null) {
  if (!name) return 'A';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || 'A';
}

/** Shows the user's photo when available, otherwise a gradient initials badge. */
export default function Avatar({ name, src, className = '' }: AvatarProps) {
  if (src) {
    return <img src={src} alt={name ?? 'User'} className={`rounded-full object-cover ${className}`} />;
  }
  return (
    <div
      aria-label={name ?? 'User'}
      className={`rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-br from-aurora-blue to-aurora-purple select-none ${className}`}
    >
      {initials(name)}
    </div>
  );
}
