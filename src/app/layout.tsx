import { Providers } from './provider';

export const metadata = {
  title: 'Data Table Manager',
  description: 'Dynamic data table with Redux and Material UI'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
