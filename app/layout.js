import { ViewTransitions } from 'next-view-transitions';
import './globals.css';
import { Inter, Roboto, Montserrat } from 'next/font/google';
import Header from '@/layouts/Header';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin', 'cyrillic'],
  weight: ['400'],
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['700'],
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const siteName = 'Клиника';
const siteDescription =
  'Медицинская клиника: запись к врачам, каталог специальностей и услуг, актуальные цены.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — врачи и медицинские услуги`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName,
    title: `${siteName} — врачи и медицинские услуги`,
    description: siteDescription,
  },
};

export default function RootLayout({ children }) {
  return (
    <ViewTransitions>
      <html lang="ru">
        <body>            
          <Header />
          {children}
        </body>
      </html>
    </ViewTransitions>
  );
}
