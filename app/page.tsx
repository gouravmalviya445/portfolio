import PortfolioShell from "@/components/PortfolioShell";
import { listProjects } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function HomePage() {
  const projects = listProjects();
  return <PortfolioShell initialProjects={projects} />;
}
