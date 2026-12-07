"use client";

import { useState } from "react";
import { Linkedin } from "lucide-react";
import type { TeamMember } from "@/lib/data/team";

interface TeamCardProps {
  member: TeamMember;
  photoAvailable: boolean;
}

export function TeamCard({ member, photoAvailable }: TeamCardProps) {
  const [imgFailed, setImgFailed] = useState(!photoAvailable);

  return (
    <div className="w-full group rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition duration-200 flex flex-col items-center text-center space-y-4">
      {/* Avatar / Photo with clean initials fallback */}
      <div className="relative h-24 w-24 rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50 flex items-center justify-center shrink-0 shadow-inner">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.imagePath}
            alt={`${member.name}, ${member.role} at VyparX`}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <span
            aria-label={`${member.name} initials`}
            className="text-2xl font-extrabold tracking-tight text-blue-700 select-none"
          >
            {member.initials}
          </span>
        )}
      </div>

      {/* Name & Role */}
      <div className="space-y-1.5">
        <span className="inline-block rounded-full bg-blue-50 border border-blue-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-700">
          {member.role}
        </span>
        <h3 className="text-lg font-bold text-slate-900 tracking-tight">
          {member.name}
        </h3>
        <p className="text-xs font-medium text-slate-500">{member.roleTitle}</p>
      </div>

      {/* Role-based introduction */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
        {member.bio}
      </p>

      {/* LinkedIn Link — rendered only when an actual URL is provided */}
      {member.linkedinUrl && (
        <div className="pt-2">
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline transition"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn Profile
          </a>
        </div>
      )}
    </div>
  );
}
