import "./globals.css";
import Footer from "./Components/footer";
import Header from "./Components/header";



export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html>
      <Header/>
      <body>
        {children}
      </body>
      <Footer/>
    </html>
  );
}