import PageIntro from "@/components/sections/PageIntro";
import Portfolio from "@/components/sections/Portfolio";

export default function WorkPage() {
  return (
    <main id="main-content">
      <PageIntro eyebrow="SELECTED WORK" title="A first look at what thoughtful digital design can do." description="Explore concept directions for businesses that need a clearer, more confident online presence." />
      <Portfolio />
    </main>
  );
}