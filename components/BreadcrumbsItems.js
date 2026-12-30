import Link from 'next/link';

export default function BreadcrumbsItems({ items, className = '' }) {
  if (!items || items.length === 0) return null;

  return (
    <ul className={`p1 r-2 flex-wrap items-center   ${className}`}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={index} className="r-2 items-center">
            {isLast ? (
              <span className="text-muted font-medium">{item.label}</span>
            ) : (
              <Link href={item.href} className="link">
                {item.label}
              </Link>
            )}
            {!isLast && <span className="text-faint">/</span>}
          </li>
        );
      })}
    </ul>
  );
}