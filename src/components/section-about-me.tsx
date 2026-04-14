import { FC } from "react";
import { Trans } from "react-i18next";
import { useINTL } from "../hooks/useINTL";
import { getCareerSpan } from "@/utils/career-span";

export const SectionAboutMe: FC = () => {
  const { currentLanguage } = useINTL();
  const years = getCareerSpan().years;
  return (
    <section
      className={`
        flex
        2xl:max-w-1/2
        xl:max-w-1/2
        items-center 
        justify-center
        ml-auto 
        mb-14 
        mr-auto 
        border-1 
        p-4 
        text-center 
        rounded-md 
        border-gray-700
        max-md:flex-col
      `}
    >
      <p>
        <Trans
          i18nKey="WHO_AM_I"
          lang={currentLanguage}
          values={{ years }}
          components={{
            highlight: (
              <span className="text-cyan-400 font-semibold tabular-nums" />
            ),
          }}
        />
      </p>
    </section>
  );
};
