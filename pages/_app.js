import "@/styles/globals.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import { SessionProvider } from "next-auth/react";
import { useRouter } from 'next/router';


function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const noLayoutPages = ['/login'];
  const showLayout = !noLayoutPages.includes(router.pathname);

  return (
    <>
    <SessionProvider session={pageProps.session}>
      {showLayout && <Navbar />}
      <Component {...pageProps} />
      {showLayout && <Footer />}
      </SessionProvider>
    </>
  );
}

export default MyApp;
