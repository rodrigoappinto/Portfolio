import Welcome from "./Components/Welcome";
import PortfolioSection from "./Components/PortfolioSection";
import About from "./Components/About";

// Re-fetch the photo list from Firestore at most once an hour,
// so new photos appear without a redeploy.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Welcome />
      <PortfolioSection />
      <About />
    </>
  );
}
