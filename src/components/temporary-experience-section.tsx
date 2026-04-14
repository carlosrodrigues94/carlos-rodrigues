import { useMemo } from "react";
import { TemporaryExperience } from "../types";
import { useINTL } from "../hooks/useINTL";
import { ExperienceTechnologies } from "./experience-technologies";

interface TemporaryExperienceSectionProps {
  experiences: TemporaryExperience[];
}

export const TemporaryExperienceSection: React.FC<
  TemporaryExperienceSectionProps
> = ({ experiences }) => {
  const { translate } = useINTL();

  const translatedExperiences = useMemo(() => {
    return experiences.map((item) => ({
      ...item,
      description: translate(item.description),
    }));
  }, [translate, experiences]);

  if (!translatedExperiences.length) {
    return null;
  }

  return (
    <div className="w-full py-8">
      <h2 className="text-2xl font-bold text-white text-center mb-12">
        {translate("ADDITIONAL_TEMPORARY_EXPERIENCES")}
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {translatedExperiences.map((experience) => (
          <div
            key={experience.id}
            className="p-5 rounded-lg border border-gray-700 bg-gray-800 shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold text-white">
                {experience.company}
              </h3>
              <span className="text-sm text-gray-300">
                {experience.periodInMonths === 1
                  ? translate("TEMP_DURATION_ONE_MONTH")
                  : translate("TEMP_DURATION_MONTHS", {
                      count: experience.periodInMonths,
                    })}
              </span>
            </div>
            <h4 className="text-sm font-semibold text-gray-200 mt-1">
              {experience.title}
            </h4>
            <p className="text-sm text-gray-200 mt-3">
              {experience.description}
            </p>
            <ExperienceTechnologies technologies={experience.technologies} />
          </div>
        ))}
      </div>
    </div>
  );
};
