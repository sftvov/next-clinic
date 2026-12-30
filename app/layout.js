import { ViewTransitions } from 'next-view-transitions';
import './globals.css';
import { Inter, Roboto, Montserrat } from 'next/font/google';
import Header from '@/layouts/Header';
import { siteUrl, siteName, siteDescription } from '@/lib/site';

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
