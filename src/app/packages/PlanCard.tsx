import Image from "next/image";
import { Plan, CategoryKey } from "../types";
import { IoMdCall } from "react-icons/io";
import RouterImg from "../../../public/assets/images/routerimge.jpg";
import SmartphoneImg from "../../../public/assets/images/galaxy.jpg";
import { Dialog, DialogContent, DialogTrigger } from "../../components/ui/dialog";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const deviceImages: Record<string, any> = {
  "rh": RouterImg,
  "ds": SmartphoneImg,
};

function getDeviceImage(id: string) {
  const prefix = id.split("-")[0];
  return deviceImages[prefix] ?? null;
}

interface PlanCardProps {
  plan: Plan;
  activeCat: CategoryKey;
  onSelect: (plan: Plan) => void;
}

export function PlanCard({ plan, activeCat, onSelect }: PlanCardProps) {
  const isDevice = activeCat === "devices";

  // Device card 
  if (isDevice) {
    const img = getDeviceImage(plan.id);

    return (
      <div
        className={`relative flex flex-col rounded-xl border overflow-hidden bg-white transition-all duration-200 hover:shadow-[0_4px_20px_rgba(29,117,179,0.10)] hover:border-[#1d75b3]/40 ${plan.popular ? "border-[#1d75b3] border-[1.5px]" : "border-gray-200 border-[0.5px]"
          }`}
      >
        {plan.popular && (
          <span className="absolute top-3 right-3 z-10 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#E6F1FB] text-[#0C447C]">
            Popular
          </span>
        )}

        {/* image */}
        <div className="bg-gradient-to-b from-gray-50 to-white flex items-center justify-center h-44 px-6 pt-4 pb-2">
          {img ? (
            <Dialog>
              <DialogTrigger asChild>
                <div className="relative h-44 w-full cursor-zoom-in">
                  <Image
                    src={plan.image || img}
                    alt={plan.vol}
                    fill
                    className="object-cover rounded-t-xl"
                  />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl border-none bg-transparent shadow-none p-0">
                <div className="relative w-full h-[80vh]">
                  <Image
                    src={plan.image || img}
                    alt={plan.vol}
                    fill
                    className="object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <div className="h-36 w-full bg-gray-100 rounded-xl flex items-center justify-center text-gray-300 text-xs">
              No image
            </div>
          )}
        </div>


        <div className="flex flex-col gap-2 p-4 border-t border-gray-100">

          <p className="text-sm font-medium text-[#0a0a0a]/80 leading-snug">{plan.vol}</p>


          {plan.speed && (
            <div className="flex flex-wrap gap-1.5">
              {plan.speed.split("·").map((spec, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium"
                >
                  {spec.trim()}
                </span>
              ))}
            </div>
          )}


          <p className="text-base font-semibold text-[#1d75b3]">{plan.price}</p>


          <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
            <IoMdCall className="w-3 h-3 shrink-0" />
            Call: <a href="tel:1150" className="text-[#1d75b3] hover:underline font-medium">1150</a>
          </div>
          <a href="https://wa.me/250794766463" target="_blank" rel="noopener noreferrer" className="text-[#1d75b3] hover:underline font-medium">
            <button
              className="w-full h-8 rounded-lg bg-[#1d75b3] hover:bg-[#0c3d6b] active:scale-[0.98] text-white text-sm font-medium transition-all duration-150 cursor-pointer mt-1"
            >
              Order now
            </button></a>
        </div>
      </div>
    );
  }


  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(29,117,179,0.12)] ${plan.popular
        ? "border-[#1d75b3] shadow-[0_4px_20px_rgba(29,117,179,0.10)]"
        : "border-gray-200 hover:border-[#1d75b3]/50"
        }`}
    >
      <div className="flex absolute top-3 right-3 min-h-6 flex-wrap items-center gap-1.5">
        {plan.popular && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1d75b3] px-2.5 py-0.5 text-[11px] font-medium text-white">
            Popular
          </span>
        )}
        {plan.unlimited && (
          <span className="inline-flex items-center rounded-full border border-[#1d75b3] px-2.5 py-0.5 text-[11px] font-medium text-[#1d75b3]">
            {plan.vol === "180 GB" || plan.vol === "300 GB" || plan.vol === "500 GB" ? "Ikirenga" : "Unlimited"}
          </span>
        )}
      </div>


      <div className="mt-3">
        <p className="flex items-baseline gap-1.5">
          <span className="text-3xl font-semibold tracking-tight text-[#0a2540]">{plan.vol}</span>
          {plan.unit && <span className="text-sm font-medium text-gray-400">{plan.unit}</span>}
        </p>

        <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#f5f0e8] px-2.5 py-1 text-sm text-gray-600">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {plan.validity}
        </span>
      </div>


      <div className="mt-auto pt-5">
        <div className="mb-3 border-t border-dashed border-gray-200 pt-4">
          <p className="text-2xl font-semibold text-[#1d75b3]">{plan.price}</p>
          <p className="text-xs font-normal text-gray-500">
            {plan.vol === "180 GB" || plan.vol === "300 GB" || plan.vol === "500 GB" ? "New customers get a 4G router with first 30-day bundle." : ""}
          </p>
        </div>

        {/* <button
          type="button"
          onClick={() => onSelect(plan)}
          aria-label={`Select ${plan.vol} ${plan.unit ?? ""} plan`}
          className={`h-9 w-full cursor-pointer rounded-lg text-sm font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d75b3]/40 focus-visible:ring-offset-2 ${plan.popular
            ? "bg-[#1d75b3] text-white hover:bg-[#0c3d6b]"
            : "border border-[#1d75b3] text-[#1d75b3] hover:bg-[#1d75b3] hover:text-white"
            }`}
        >
          Select
        </button> */}
      </div>
    </div>
  );
}
