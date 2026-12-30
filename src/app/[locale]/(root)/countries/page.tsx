import { api } from "@/lib/api";
import { firstSearchParam } from "@/lib/utils";
import { getLocale, getTranslations } from "next-intl/server";
import CountriesTitle from "@/components/countries/CountriesTitle";
import GlobalSearch from "@/components/shared/GlobalSearch";
import Pagination from "@/components/shared/Pagination";
import ContainerEmpty from "@/components/countries/CountryEmpty";
import CountryCard from "@/components/countries/CountryCard";
import { Suspense } from "react";
import SearchSkeleton from "@/components/skeleton/SearchSkeleton";
import ErrorState from "@/components/shared/ErrorState";

export async function generateMetadata() {
  const t = await getTranslations("public.countries.metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

const CountriesPage = async ({
  searchParams,
}: PageProps<"/[locale]/countries">) => {
  const { page, search_query } = await searchParams;
  const normalizedPage = firstSearchParam(page);
  const currentPage = Number(normalizedPage) || 1;
  const searchQuery = firstSearchParam(search_query) ?? "";

  const [result, t, locale] = await Promise.all([
    api.countries.getCountries(searchQuery, currentPage),
    getTranslations("public.countries"),
    getLocale(),
  ]);

  if (!result.success)
    return (
      <ErrorState
        layout="page"
        status={result.status}
        message={result.error.message}
      />
    );

  const { countries, totalItems, totalPages } = result.data;

  return (
    <section className="bg-surface-container-lowest min-h-screen py-10 sm:py-16">
      <div className="section-container">
        <div className="border-border mb-8 flex flex-col gap-4 border-b pb-6 md:flex-row md:items-center md:justify-between">
          <CountriesTitle totalItems={totalItems} translate={t} />
          <Suspense fallback={<SearchSkeleton />}>
            <GlobalSearch searchPlaceholder={t("search.placeholder")} />
          </Suspense>
        </div>
        {countries.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {countries.map((country) => (
                <CountryCard
                  key={country.id}
                  country={country}
                  locale={locale}
                  translate={t}
                />
              ))}
            </div>
            <Pagination totalPages={totalPages} />
          </>
        ) : (
          <ContainerEmpty
            title={t("empty.title")}
            description={t("empty.description")}
            clearText={t("search.clear")}
          />
        )}
      </div>
    </section>
  );
};

export default CountriesPage;
