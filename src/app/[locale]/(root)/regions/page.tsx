import { api } from "@/lib/api";
import { firstSearchParam } from "@/lib/utils";
import { getLocale, getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { Suspense } from "react";
import Title from "@/components/regions/list/Title";
import GlobalSearch from "@/components/shared/GlobalSearch";
import Empty from "@/components/regions/list/Empty";
import SearchSkeleton from "@/components/skeleton/SearchSkeleton";
import List from "@/components/regions/list/List";
import Pagination from "@/components/shared/Pagination";
import { MapPinOff } from "lucide-react";
import ErrorState from "@/components/shared/ErrorState";

// ─────────────────────────────────────────────────────────────────────────────
// METADATA (bilingual — next-intl resolves locale automatically)
// ─────────────────────────────────────────────────────────────────────────────

export async function generateMetadata() {
  const t = await getTranslations("public.regions.metadata");
  return {
    title: t("title"),
    description: t("description"),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

const AllRegionsPage = async ({
  searchParams,
}: PageProps<"/[locale]/regions">) => {
  const { page, search_query } = await searchParams;
  const normalizedPage = firstSearchParam(page);
  const currentPage = Number(normalizedPage) || 1;
  const searchQuery = firstSearchParam(search_query) ?? "";

  const [t, locale, requestHeaders] = await Promise.all([
    getTranslations("public.regions"),
    getLocale(),
    headers(),
  ]);

  const [result, session] = await Promise.all([
    api.regions.getRegions(searchQuery, currentPage),
    auth.api.getSession({ headers: requestHeaders }),
  ]);

  const isAdmin = session?.user?.role === "admin";
  const isRTL = locale === "ar";
  if (!result.success) {
    return (
      <ErrorState
        layout="page"
        status={result.status}
        message={result.error.message}
      />
    );
  }

  const { regions, totalItems, totalPages } = result.data;

  return (
    <section className="bg-surface-container-lowest min-h-screen py-10 sm:py-16">
      <div className="section-container">
        {/* Header row: title + admin CTA */}
        <div className="border-border mb-8 flex flex-col gap-6 border-b pb-6">
          <Title t={t} totalItems={totalItems} isAdmin={isAdmin} />

          {/* Search bar */}
          <div className="flex justify-start md:justify-end">
            <Suspense fallback={<SearchSkeleton />}>
              <GlobalSearch searchPlaceholder={t("search.placeholder")} />
            </Suspense>
          </div>
        </div>

        {/* Content */}
        {regions.length > 0 ? (
          <>
            <List regions={regions} translate={t} isRTL={isRTL} />
            <Pagination totalPages={totalPages} />
          </>
        ) : (
          <Empty
            IconTitle={MapPinOff}
            title={t("empty.title")}
            description={t("empty.description")}
          />
        )}
      </div>
    </section>
  );
};

export default AllRegionsPage;
