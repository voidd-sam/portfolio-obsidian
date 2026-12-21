import { openSourceProjects } from "@/data/opensource";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import OpenSourceCard from "./OpenSourceCard";

const OpenSourceSection = () => {
  const preview = openSourceProjects.slice(0, 4);

  return (
    <section id="opensource" className="w-full space-y-6">
      <p className="section-title">Contributions</p>

      <div className="flex flex-col gap-4">
        {preview.map((project) => (
          <OpenSourceCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <Link to="/opensource" className="btn-glass !px-5 !py-3 !text-[13px]">
          View all Contributions ({openSourceProjects.length})
          <ChevronRight className="nudge-right" size={14} strokeWidth={2.25} />
        </Link>
      </div>
    </section>
  );
};

export default OpenSourceSection;
