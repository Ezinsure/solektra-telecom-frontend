"use client";

import { use, useMemo, useState } from "react";
import { PaymentModal } from "./PaymentMode";
import { categories, plansData } from "./plans";                 
import { CategoryKey, Plan, PlanSection } from "../types";        
import SidebarPage from "./Sidebar";
import PlanGrid from "./PlanGrid";
import { ValidityFilter, VALIDITY_OPTIONS, type ValidityKey } from "@/components/validityFilter"; 

type Props = {
  searchParams: Promise<{
    cat?: string;
    sub?: string;
  }>;
};

type Duration = Exclude<ValidityKey, "all">;

const onlyDuration = (section: PlanSection, key: Duration): PlanSection => ({
  ...section,
  daily: key === "daily" ? section.daily : [],
  weekly: key === "weekly" ? section.weekly : [],
  monthly: key === "monthly" ? section.monthly : [],
  monthlyOutside: key === "monthly" ? section.monthlyOutside : undefined,
});

const countFor = (section: PlanSection, key: Duration) =>
  key === "monthly"
    ? (section.monthly?.length ?? 0) + (section.monthlyOutside?.length ?? 0)
    : (section[key]?.length ?? 0);

const PricingPage = ({ searchParams }: Props) => {
  const resolvedSearchParams = use(searchParams);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [activeCat, setActiveCat] = useState<CategoryKey>(
    (resolvedSearchParams.cat as CategoryKey) ?? "4g"
  );

  const [activeSub, setActiveSub] = useState(
    resolvedSearchParams.sub ?? "volume"
  );

  const [validity, setValidity] = useState<ValidityKey>("all");

  const planKey = `${activeCat}-${activeSub}`;
  const currentSection = plansData[planKey] ?? {
    title: "Plans",
    desc: "",
    daily: [],
    weekly: [],
    monthly: [],
  };

  const filtering = validity !== "all";
  const filterLabel = VALIDITY_OPTIONS.find((o) => o.key === validity)?.label;

  const globalGroups = useMemo(() => {
    if (validity === "all") return [];
    return categories
      .filter((cat) => cat.key !== "devices") 
      .flatMap((cat) =>
        cat.subs.map((sub) => ({ cat, sub, section: plansData[`${cat.key}-${sub.key}`] }))
      )
      .filter((g) => g.section && countFor(g.section, validity) > 0);
  }, [validity]);

  const totalFound = globalGroups.reduce(
    (n, g) => n + countFor(g.section, validity as Duration),
    0
  );

  const handleSelect = (cat: CategoryKey, sub: string) => {
    setActiveCat(cat);
    setActiveSub(sub);
    setValidity("all"); 
  };

  return (
    <main className="bg-white text-[#0a0a0a] min-h-screen py-3 container mx-auto max-w-10xl">
      <div className="">
      </div>
      <div className="  bg-white/20 gap-3">
        <SidebarPage
          activeCat={activeCat}
          activeSub={activeSub}
          onSelect={handleSelect} />

        <div className="flex flex-col gap-3 px-10 pt-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[17px] font-medium text-gray-900">
              {filtering ? `${filterLabel} plans : all categories` : currentSection.title}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5 max-w-4xl">
              {filtering
                ? ` plan${totalFound === 1 ? "" : "s"} across every category.`
                : currentSection.desc}
            </p>
          </div>
          <ValidityFilter value={validity} onChange={setValidity} />
        </div>

        {filtering ? (
          globalGroups.length > 0 ? (
            globalGroups.map((g) => (
              <div key={`${g.cat.key}-${g.sub.key}`}>
                <h3 className="px-10 pt-6 text-sm font-semibold text-[#0072ce]">
                  {g.section.title} 
                </h3>
                <PlanGrid
                  hideHeader
                  className="px-10 pb-4 pt-3"
                  section={onlyDuration(g.section, validity as Duration)}
                  onSelect={setSelectedPlan}
                  activeCat={g.cat.key as CategoryKey}
                />
              </div>
            ))
          ) : (
            <p className="px-10 py-16 text-center text-gray-500">
              No {filterLabel} plans found.{" "}
              <button
                className="font-medium text-[#0072ce] hover:underline"
                onClick={() => setValidity("all")}
              >
                Clear filter
              </button>
            </p>
          )
        ) : (
          <PlanGrid
            hideHeader
            className="px-10 pb-10 pt-5"
            section={currentSection}
            onSelect={setSelectedPlan}
            activeCat={activeCat}
          />
        )}
      </div>

      {selectedPlan && (
        <PaymentModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)} />
      )}
    </main>
  );
}
export default PricingPage
