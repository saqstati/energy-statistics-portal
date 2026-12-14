import { Suspense } from "react";
import Header from "./assets/components/Header/Header";
import Footer from "./assets/components/Footer/Footer";
import ErrorPage from "./assets/components/ErrorPage/ErrorPage";
import { Outlet, useParams } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

function App() {
  const { language } = useParams();

  if (language !== "ge" && language !== "en") {
    return <ErrorPage />;
  }

  return (
    <>
      <Header />
      <main>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Analytics />
    </>
  );
}

export default App;
