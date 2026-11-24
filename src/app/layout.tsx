
import Header from "./Component/Header";
import Loader from "./Component/loader";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html>
      <div>
      <Loader/>
      </div>
      <Header/>
      <body>{children}</body>
    </html>
  );
}
