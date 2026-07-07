interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
};

const colors = [
  'bg-emerald-500',
  'bg-teal-500',
  'bg-indigo-500',
  'bg-blue-500',
  'bg-violet-500',
  'bg-cyan-500',
];

function getColor(name: string) {
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${getColor(name)} ${sizes[size]}`}
    >
      {initials}
    </div>
  );
}
