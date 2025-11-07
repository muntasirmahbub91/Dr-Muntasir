
export type ResultType = "normal"|"hypo"|"hyper"|"sub-hypo"|"sub-hyper"|"possible-hypo"|"possible-hyper"|"insufficient";

export type Severity = "green" | "amber" | "red";

export type EvalResult = { 
  type: ResultType; 
  headline: string; 
  advisory: string; 
  severity: Severity;
};

export type Language = 'bn' | 'en';
