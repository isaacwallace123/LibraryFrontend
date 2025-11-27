import api from "@shared/lib/api";

import type { Loan } from "@features/loans/types/loan";

export async function getLoans(accountId: string): Promise<Loan[]> {
  const res = await api.get(`/v1/accounts/${accountId}/loans`);
  return res.data;
}

export async function getLoan(accountId: string, loanId: string): Promise<Loan> {
  const res = await api.get(`/v1/accounts/${accountId}/loans/${loanId}`);
  return res.data;
}
