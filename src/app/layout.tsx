import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flowlist',
  description: 'A full-stack productivity app build with Next.js',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}