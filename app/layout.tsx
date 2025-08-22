
import "./globals.css";
import BottomNavigation from '../components/BottomNavigation';



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body
      
      >
        {children}
        <BottomNavigation/>
      </body>
    </html>
  );
}
