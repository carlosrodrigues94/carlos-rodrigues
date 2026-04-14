import { FC, useId, useState } from "react";
import { iconColors, icons } from "../styles/icons";
import { useINTL } from "../hooks/useINTL";

interface ExperienceTechnologiesProps {
  technologies: string[];
}

export const ExperienceTechnologies: FC<ExperienceTechnologiesProps> = ({
  technologies,
}) => {
  const { translate } = useINTL();
  const panelId = useId();
  const [open, setOpen] = useState(false);

  if (!technologies.length) {
    return null;
  }

  return (
    <div className="mt-3 pt-3 border-t border-white/30">
      <button
        type="button"
        id={`${panelId}-trigger`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`
          w-full cursor-pointer text-left
          flex items-center justify-between gap-2
          text-xs font-semibold uppercase tracking-wide
          text-white
          select-none
          rounded-sm
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80
        `}
      >
        <span>{translate("TECH_STACK")}</span>
        <span
          className={`
            inline-block text-[0.65rem] leading-none opacity-80
            transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
            motion-reduce:transition-none
            ${open ? "rotate-180" : "rotate-0"}
          `}
          aria-hidden
        >
          {"\u25BC"}
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={`${panelId}-trigger`}
        className={[
          "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-wrap gap-2 pt-2 pb-0.5">
            {technologies.map((technology) => {
              const Icon = icons[technology] || icons.react;
              const color = iconColors[technology] || iconColors.react;

              return (
                <div
                  key={technology}
                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-black/20"
                >
                  <Icon color={color} size={14} />
                  <span className="capitalize text-xs text-white">
                    {technology}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
