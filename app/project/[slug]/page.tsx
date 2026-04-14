import { PROJECTS } from "@/lib/data";
import ProjectClient from "./ProjectClient";

export function generateStaticParams() {
    return PROJECTS.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <ProjectClient slug={slug} />;
}
