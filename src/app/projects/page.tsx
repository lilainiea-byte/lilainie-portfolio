import type { Metadata } from "next";
import LabSection from "@/components/LabSection";
import WorkExplorer from "@/components/WorkExplorer";
import { parseType } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "The Lab and selected work: youth programs, health campaigns and products in progress, each designed around why people engage or walk away.",
};

// Rendered per request so a deep link like /projects?type=lab arrives already filtered (no flash).
export const dynamic = "force-dynamic";

export default async function Projects({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const type = parseType((await searchParams).type);
  return (
    <div style={{ paddingTop: "clamp(40px, 8svh, 90px)" }}>
      <h1 className="sr-only">Work</h1>
      <LabSection />
      <WorkExplorer key={type} initialType={type} />
    </div>
  );
}
