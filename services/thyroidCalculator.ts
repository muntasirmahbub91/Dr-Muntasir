
import { EvalResult, ResultType } from '../types';

interface ThyroidInputs {
    tsh?: number | null;
    ft4?: number | null;
}

type EvalResultKeys = Omit<EvalResult, 'headline' | 'advisory'> & {
    headlineKey: string;
    advisoryKey: string;
};

export const evaluateThyroid = ({ tsh, ft4 }: ThyroidInputs): EvalResultKeys => {
    if (tsh === undefined || tsh === null) {
        return { type: "insufficient", headlineKey: "calc.result.insufficient.headline", advisoryKey: "calc.result.insufficient.advisory_tsh_needed", severity: "amber" };
    }

    if (ft4 !== undefined && ft4 !== null) {
        // Both TSH and FT4 are present
        if (tsh >= 0.4 && tsh <= 4.0 && ft4 >= 0.8 && ft4 <= 1.8) {
            return { type: "normal", headlineKey: "calc.result.normal.headline", advisoryKey: "calc.result.normal.advisory", severity: "green" };
        }
        if (tsh > 4.0 && ft4 < 0.8) {
            return { type: "hypo", headlineKey: "calc.result.hypo.headline", advisoryKey: "calc.result.hypo.advisory", severity: "red" };
        }
        if (tsh < 0.4 && ft4 > 1.8) {
            return { type: "hyper", headlineKey: "calc.result.hyper.headline", advisoryKey: "calc.result.hyper.advisory", severity: "red" };
        }
        if (tsh > 4.0 && ft4 >= 0.8 && ft4 <= 1.8) {
            return { type: "sub-hypo", headlineKey: "calc.result.sub_hypo.headline", advisoryKey: "calc.result.sub_hypo.advisory", severity: "amber" };
        }
        if (tsh < 0.4 && ft4 >= 0.8 && ft4 <= 1.8) {
            return { type: "sub-hyper", headlineKey: "calc.result.sub_hyper.headline", advisoryKey: "calc.result.sub_hyper.advisory", severity: "amber" };
        }
        // Discordant
        return { type: "insufficient", headlineKey: "calc.result.discordant.headline", advisoryKey: "calc.result.discordant.advisory", severity: "amber" };
    } else {
        // Only TSH is present
        if (tsh >= 10) {
            return { type: "possible-hypo", headlineKey: "calc.result.possible_hypo.headline", advisoryKey: "calc.result.possible_hypo.advisory", severity: "red" };
        }
        if (tsh <= 0.01) {
            return { type: "possible-hyper", headlineKey: "calc.result.possible_hyper.headline", advisoryKey: "calc.result.possible_hyper.advisory", severity: "red" };
        }
        if (tsh < 0.4 || tsh > 4.0) {
             return { type: "insufficient", headlineKey: "calc.result.insufficient.headline", advisoryKey: "calc.result.insufficient.advisory_ft4_needed", severity: "amber" };
        }
        // TSH is normal, but no FT4
        return { type: "insufficient", headlineKey: "calc.result.insufficient.headline", advisoryKey: "calc.result.insufficient.advisory_tsh_normal", severity: "amber" };
    }
};
