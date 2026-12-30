import BreadcrumbsItems from '@/components/BreadcrumbsItems';

export default function Breadcrumbs({ items, className = '' }) {
  if (!items || items.length === 0) return null;

  return (
    <nav className={`py-4 ${className}`} aria-label="Хлебные крошки">
      <div className="container">
        <BreadcrumbsItems items={items} />
      </div>
    </nav>
  );
}
