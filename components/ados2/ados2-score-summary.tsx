import {
  ADOS2_MODULE1_ALGORITHM_LABELS,
  type Ados2ScoreSummary,
} from "@/lib/ados2-scoring";
import type { TestType } from "@/lib/types";
import { Ados2ScoreDomainBlock } from "./ados2-score-domain-block";

type Ados2ScoreSummaryProps = {
  test: TestType;
  summary: Ados2ScoreSummary;
};

export function Ados2ScoreSummaryView({
  test,
  summary,
}: Ados2ScoreSummaryProps) {
  const isModulo1 = test === "ADOS2_MODULO1";
  const usesAsCrr = test === "ADOS2_NINO" || isModulo1;
  const grandTotalLabel = isModulo1
    ? "PUNTUACIÓN TOTAL GLOBAL (AS + CRR)"
    : usesAsCrr
      ? "PUNTUACIÓN TOTAL (AS + CRR)"
      : "PUNTUACIÓN TOTAL C+ISR";
  const showGrandTotalOnDomain = usesAsCrr ? "crr" : "isr";

  if (isModulo1 && !summary.module1Algorithm) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600">
        Codifica el ítem A1 para saber qué algoritmo aplicar.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {isModulo1 && summary.module1Algorithm ? (
        <dl className="grid grid-cols-2 gap-4 rounded-lg border border-slate-200 bg-white p-4">
          <div>
            <dt className="text-xs font-medium text-slate-500">Algoritmo</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {ADOS2_MODULE1_ALGORITHM_LABELS[summary.module1Algorithm]}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">
              Clasificación del ADOS-2
            </dt>
            <dd className="mt-1 font-semibold text-slate-900">
              {summary.classification ?? "—"}
            </dd>
          </div>
        </dl>
      ) : null}
      {summary.domains.map((domain) => (
        <Ados2ScoreDomainBlock
          key={domain.id}
          domain={domain}
          showGrandTotal={domain.id === showGrandTotalOnDomain}
          grandTotal={
            domain.id === showGrandTotalOnDomain ? summary.cPlusIsr : undefined
          }
          grandTotalLabel={grandTotalLabel}
        />
      ))}
    </div>
  );
}
