import api from "@shared/lib/api";

import type { Customer } from "@features/customers/types/customer";

export async function getCustomers(): Promise<Customer[]> {
  const res = await api.get("/v1/accounts");
  return res.data;
}

export async function getCustomer(id: string): Promise<Customer> {
  const res = await api.get(`/v1/accounts/${id}`);
  return res.data;
}
