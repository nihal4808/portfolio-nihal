import { fetchGitHubProjects } from "@/components/projects";
import { fetchGalleryImages } from "@/lib/gallery";
import { ResponsiveLayout } from "@/components/layouts/responsive-layout";

export default async function Home() {
  const [projects, galleryImages] = await Promise.all([
    fetchGitHubProjects("nihal4808"),
    fetchGalleryImages(),
  ]);

  return <ResponsiveLayout projects={projects} galleryImages={galleryImages} />;
}
