export type Phone = { label: string; number: string };
export type Email = { label: string; address: string };
export type Address = { line1: string; line2?: string; city: string; state: string; country: string; postalCode: string };

export type Person = {
  _id?: string;
  firstName: string;
  lastName: string;
  jobTitle?: string;
  company?: string;
  phones: Phone[];
  emails: Email[];
  addresses: Address[];
  deleted?: boolean;
};

export type Paged<T> = { items: T[]; total: number; page: number; limit: number };