import { fetchGitHubProjects } from "@/components/projects";
import { ResponsiveLayout } from "@/components/layouts/responsive-layout";

export default async function Home() {
  const projects = await fetchGitHubProjects("nihal4808");

  return <ResponsiveLayout projects={projects} />;
}
