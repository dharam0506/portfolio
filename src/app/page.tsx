import { getPortfolioContent } from "@/lib/content/store";
import { PortfolioDeck } from "@/components/layout/PortfolioDeck";

export const revalidate = 60;

export default async function HomePage() {
  const { content } = await getPortfolioContent();

  return <PortfolioDeck content={content} />;
}
