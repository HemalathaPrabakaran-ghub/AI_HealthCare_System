import './globals.css';

export const metadata = {
  title: 'AI Healthcare System',
  description: 'AI-powered Symptom Checker and Doctor Booking Platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="app-container">
          {children}
        </main>
      </body>
    </html>
  );
}
