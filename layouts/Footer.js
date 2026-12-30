import { siteName } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="py-4 bg-white border-t border-line">
      <div className="container text-center">
        <p className="p2 text-muted">
          © {new Date().getFullYear()} {siteName}
        </p>
      </div>
    </footer>
  );
}
