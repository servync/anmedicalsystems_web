import { CAREERS_CANDIDATE_NOTE, type CareerOpening } from "@/data/careersOpenings";
import { contactJobApplyUrl } from "@/lib/contactApply";

export function JobOpeningCard({ job }: { job: CareerOpening }) {
  return (
    <div className="group bg-surface-container-lowest p-5 md:p-8 rounded-xl flex flex-col md:flex-row items-stretch md:items-center justify-between transition-all border border-transparent hover:border-outline-variant/30">
      <div className="flex-1 mb-6 md:mb-0 w-full md:w-auto">
        <span className="inline-block bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded mb-2 uppercase tracking-tighter">
          {job.category}
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-primary">{job.title}</h3>
        <div className="flex flex-wrap gap-4 mt-2 text-sm text-on-surface-variant">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">location_on</span>
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">schedule</span>
            {job.employmentType}
          </span>
        </div>
        <p className="mt-4 text-sm text-on-surface-variant leading-relaxed font-body max-w-3xl">
          <span className="font-semibold text-on-surface">Experience: </span>
          {job.experience}
        </p>
        <div className="mt-4 text-sm text-on-surface-variant leading-relaxed font-body max-w-3xl">
          <p className="font-semibold text-on-surface mb-2">Key responsibilities</p>
          <ul className="list-disc pl-5 space-y-1.5">
            {job.responsibilities.map((item, index) => (
              <li key={`${job.id}-${index}`}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-on-surface-variant">{CAREERS_CANDIDATE_NOTE}</p>
        </div>
      </div>
      <div className="flex items-stretch md:items-center gap-4 md:gap-8 shrink-0 w-full md:w-auto justify-stretch md:justify-end">
        <a
          className="bg-primary text-white px-6 py-3 rounded-md font-bold text-sm group-hover:bg-primary-container transition-colors text-center cursor-pointer inline-block w-full md:w-auto"
          href={contactJobApplyUrl(job.title)}
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}
