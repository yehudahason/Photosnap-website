import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./ScrollToTop";

export default function RootLayout() {
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          const main = document.getElementById("main-content");
          if (!main) return;
          // Keep the hash-based router on its current page.
          event.preventDefault();
          main.focus();
        }}
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
