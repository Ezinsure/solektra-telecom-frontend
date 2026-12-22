import { CategoryKey, Plan, PlanSection } from "../types";
import { PlanCard } from "./PlanCard";

interface PlanGridProps {
    section: PlanSection;
    activeCat: CategoryKey;
    onSelect: (plan: Plan) => void;
    hideHeader?: boolean;
    className?: string;
}

function GridSection({
    label,
    plans,
    activeCat,
    onSelect,
}: {
    label: string;
    plans: Plan[];
    activeCat: CategoryKey;
    onSelect: (plan: Plan) => void;
}) {
    if (plans.length === 0) return null;
    return (
        <div>
            <p className="text-[13px] font-medium uppercase tracking-widest text-gray-500 mb-3">
                {label}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 auto-rows-fr">
                {plans.map((plan) => (
                    // <PlanCard key={plan.id} plan={plan} onSelect={onSelect} />
                    <PlanCard key={plan.id} plan={plan} activeCat={activeCat} onSelect={onSelect} />
                ))}
            </div>
        </div>
    );
}

const PlanGrid = ({ section, activeCat, onSelect,hideHeader = false, className = "p-10" }: PlanGridProps) => {
    const hasSections =
        (section.daily?.length ?? 0) > 0 ||
        (section.weekly?.length ?? 0) > 0 ||
        (section.monthly?.length ?? 0) > 0 ||
        (section.monthlyOutside?.length ?? 0) > 0;

    return (
        <div className={`flex-1 overflow-auto scrollbar-none rounded-3xl ${className}`}>

            {!hideHeader && (
                <div className="mb-5">
                    <h2 className="text-[17px] font-medium text-gray-900">{section.title}</h2>
                    <p className="text-sm text-gray-500 mt-0.5">{section.desc}</p>
                </div>
            )}

            {!hasSections ? (
                <div className="flex items-center justify-center h-48 text-sm text-gray-400">
                    No plans available in this category.
                </div>
            ) : (
                <div className="space-y-12">
                    <GridSection label={`${activeCat === 'devices' ? 'Available Devices' : 'Daily bundles'}`} plans={section.daily ?? []} onSelect={onSelect} activeCat={activeCat} />
                    <GridSection label={`${activeCat === 'devices' ? 'Available Devices' : 'Weekly bundles'}`} plans={section.weekly ?? []} onSelect={onSelect} activeCat={activeCat} />
                    {section.monthlyOutside ? (
                        <>
                            <GridSection label="Monthly Bundles — Available in Kigali City, Kamonyi (Ruyenzi), Rulindo (Shyorongi), Muhanga, Huye, Rusizi, Rubavu, Musanze, Bugesera, Rwamagana, and Nyagatare." plans={section.monthly ?? []} onSelect={onSelect} activeCat={activeCat} />
                            <GridSection label="Monthly Bundles — Available in all other districts and areas not listed above." plans={section.monthlyOutside} onSelect={onSelect} activeCat={activeCat} />
                        </>
                    ) : (
                        <GridSection
                            label={activeCat === "devices" ? "Available Devices" : "Monthly bundles"}
                            plans={section.monthly ?? []}
                            onSelect={onSelect}
                            activeCat={activeCat}
                        />
                    )}
                    {/* <GridSection label={`${activeCat === 'devices' ? 'Available Devices' : 'Monthly bundles'}`} plans={section.monthly ?? []} onSelect={onSelect} activeCat={activeCat} /> */}
                </div>
            )}
        </div>
    );
}
export default PlanGrid
