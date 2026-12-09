import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFoundPage() {
  return (
    <>
      <Header theme="light" />
      <main id="main-content" className="not-found">
        <span className="eyebrow dark-eye">404</span>
        <h1>Page not found.</h1>
        <p>The page you requested doesn’t exist or may have moved.</p>
        <Button href="/">Back to home</Button>
      </main>
      <Footer />
    </>
  );
}
