import './globals.css';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';

export const metadata = {
  title: 'Al Marfa Property Development W.L.L. | Facilities Should Feel Effortless | Doha, Qatar',
  description:
    'Al Marfa Property Development WLL - Doha-based critical services company specializing in Systemic Facilities Management, Workforce Solutions, Construction Management, Technical Assistance for Oil & Gas, and Real Estate Management.',
  icons: {
    icon: '/images/logo.svg',
    shortcut: '/images/favicon.png'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
