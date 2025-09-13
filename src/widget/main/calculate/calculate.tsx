import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { defaultCalculateFormData } from "./constants";
import type { CalculateForms } from "./type";
import { schema } from "./schema";
import close from "../../../shared/icon/close.png";

interface CalculateFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalculateForm = ({ isOpen, onClose }: CalculateFormProps) => {
  const [estimate, setEstimate] = useState<null | {
    total: number;
    materialsBefore: number;
    materialsAfter: number;
    labor: number;
  }>(null);

  const { register, handleSubmit, reset } = useForm<CalculateForms>({
    resolver: yupResolver(schema),
    defaultValues: defaultCalculateFormData,
  });

  function computeEstimate(data: CalculateForms) {
    const area = Number(data.area);

    const laborRate = data.repairType === "cosmetic" ? 3000 : 6000;
    const materialRateMap: Record<CalculateForms["materialQuality"], number> = {
      economy: 2000,
      standard: 3500,
      premium: 6000,
    };
    const materialRate = materialRateMap[data.materialQuality];

    const labor = area * laborRate;
    const materialsBefore = area * materialRate;

    const materialsAfter = +(materialsBefore * 0.8).toFixed(0);
    const total = +(labor + materialsAfter).toFixed(0);

    setEstimate({ total, materialsBefore, materialsAfter, labor });
  }

  const onSubmit = (d: CalculateForms) => {
    computeEstimate(d);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-[rgba(255,255,255,0.7)]">
          <div className="w-full max-w-2xl bg-bg-block rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-yeseva text-center text-secondary1">
                Calculate repair cost — Rostov-on-Don
              </h3>
              <button
                onClick={() => {
                  onClose();
                  reset();
                  setEstimate(null);
                }}
              >
                <img className="w-[38px] h-[38px]" src={close} alt="close" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              <label className="flex flex-col">
                <span className="text-sm text-secondary1">Area (m²)</span>
                <input
                  type="number"
                  {...register("area")}
                  className="mt-1 p-2 border rounded border-secondary1 text-main"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm    text-secondary1 ">Repair type</span>
                <select
                  {...register("repairType")}
                  className="mt-1 p-2 border  rounded border-secondary1  text-main"
                >
                  <option value="cosmetic">Cosmetic (light)</option>
                  <option value="major">Major (full)</option>
                </select>
              </label>

              <label className="flex flex-col">
                <span className="text-sm  text-secondary1">
                  Material quality
                </span>
                <select
                  {...register("materialQuality")}
                  className="mt-1 p-2 border rounded border-secondary1  text-main"
                >
                  <option value="economy">Economy</option>
                  <option value="standard">Standard</option>
                  <option value="premium">Premium</option>
                </select>
              </label>

              <div className="flex gap-2 mt-2">
                <button
                  type="submit"
                  className="px-15 py-3 bg-secondary1 text-main rounded tex-[14px]"
                >
                  Estimate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setEstimate(null);
                  }}
                  className="px-7 py-3 border rounded bg-secondary1 text-main"
                >
                  Reset
                </button>
              </div>
            </form>

            {estimate && (
              <div className="mt-6 bg-bg-block p-4 rounded border border-secondary1">
                <div className="flex justify-between">
                  <div>
                    <div className="lg:text-sm  text-[11px]  text-main ">
                      Labor
                    </div>
                    <div className="text-[14px]  text-secondary1 lg:text-[20px] font-nunito">
                      {estimate.labor.toLocaleString()} ₽
                    </div>
                  </div>

                  <div>
                    <div className="lg:text-sm  text-[11px]  text-main">
                      Materials (before discount)
                    </div>
                    <div className="text-[14px]  text-secondary1 lg:text-[20px] font-nunito">
                      {estimate.materialsBefore.toLocaleString()} ₽
                    </div>
                  </div>

                  <div>
                    <div className="lg:text-sm  text-[11px]  text-main">
                      Materials (after 20% discount)
                    </div>
                    <div className="text-[14px]  text-secondary1 lg:text-[20px] font-nunito">
                      {estimate.materialsAfter.toLocaleString()} ₽
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-main pt-3 flex items-center justify-between">
                  <div className="lg:text-sm  text-[11px]  text-main">
                    Total estimated cost
                  </div>
                  <div className="text-[16px]  text-secondary1 lg:text-[24px] font-nunito">
                    {estimate.total.toLocaleString()} ₽
                  </div>
                </div>

                <p className="mt-3 text-sm text-main">
                  Note: organization of work provides up to 20% savings on
                  materials and time savings up to 45 days depending on scope.
                </p>
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <button onClick={() => onClose()} className="px-4 py-2 text-main">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
