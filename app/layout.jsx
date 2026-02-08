import './globals.css';

export const metadata = {
  title: 'Lilac Template - Therapy for Adults in Minneapolis, MN',
  description: 'Professional therapy services for adults in Minneapolis. Specializing in self-esteem, relationships, and burnout.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
