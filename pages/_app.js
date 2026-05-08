import "@/styles/globals.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Loading from "./loading";

export default function App({ Component, pageProps }) {

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleStart = (url) => (url !== router.asPath) && setLoading(true);
    const handleComplete = () => setLoading(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);
return () => {

      router.events.off('routeChangeStart', handleStart);
   
    };
  }, [router]);

  return (<>
  <Navbar/>
        {loading && <Loading />}

  <Component {...pageProps} />
  <Footer />
  </>)
}

