import { ROUTES } from "@/constants/routes";
import type { _Translator } from "next-intl";
import Card from "./Card";

interface ListProps {
  translate: _Translator;
  isRTL: boolean;
  countrySlug?: string;
  regions: (RegionWithCount | RegionWithCountryAndCount)[];
}

const List = ({ regions, translate, isRTL, countrySlug }: ListProps) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {regions.map((region) => {
        const labelName = isRTL ? region.label_name_ar : region.label_name_en;

        const countryName =
          "country_name_en" in region
            ? isRTL
              ? region.country_name_ar
              : region.country_name_en
            : undefined;
        const resolvedCountrySlug =
          countrySlug ??
          ("country_slug" in region ? region.country_slug : undefined);

        if (!resolvedCountrySlug) return null;

        return (
          <Card
            key={`${region.id}-${region.slug}`}
            t={translate}
            regionUrl={ROUTES.REGION(resolvedCountrySlug, region.slug)}
            labelName={labelName}
            labels={region.labels}
            account={region.account}
            guidelines_count={region.guidelines_count}
            countryName={countryName}
            country_flag_url={
              "country_flag_url" in region ? region.country_flag_url : undefined
            }
          />
        );
      })}
    </div>
  );
};

export default List;
