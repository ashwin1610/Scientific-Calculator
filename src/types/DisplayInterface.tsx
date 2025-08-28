export interface DisplayProps {
  value: string;
  onHistoryClick: () => void;
  prevValue?: string;
  isHistoryActive?: boolean;
  lastExpression?:string;
  justEvaluated?:boolean;
}
