// coding-standard: maintained
/** The company of a buying business account or the store of a selling one, as the backend keeps it. */
export type Business = {
  kind: "company" | "store";
  id: string;
  legalName: string;
  /** Trading name of a company, name of a store. */
  displayName: string;
  registrationNumber: string;
  taxId: string;
  vatNumber: string;
  email: string;
  phone: string;
  country: string;
  /** Of a store only. */
  address: string;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string;
};
