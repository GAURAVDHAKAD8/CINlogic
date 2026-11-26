export const MIN_YEAR = 1850 // our own sanity bound, not an official MCA rule

// Company type codes (section 5 of a CIN). Consistent across secondary sources.
export const COMPANY_TYPES = {
  PLC: 'Public Limited Company',
  PTC: 'Private Limited Company',
  OPC: 'One Person Company',
  NPL: 'Not-for-Profit Licensed Company (Section 8)',
  FTC: 'Private Subsidiary of a Foreign Company',
  GOI: 'Government of India Company',
  SGC: 'State Government Company',
  FLC: 'Financial Lease Company (Public)',
  GAP: 'General Association (Public)',
  GAT: 'General Association (Private)',
  ULL: 'Public Company, Unlimited Liability',
  ULT: 'Private Company, Unlimited Liability',
}

// TODO: verify against real MCA CINs. Sources disagree on some codes
// (ISO vs GST vs vehicle codes), so both variants are listed as aliases.
// Unknown codes only produce a warning, never an error.
export const STATES = {
  AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh',
  AS: 'Assam', BR: 'Bihar', CH: 'Chandigarh', CG: 'Chhattisgarh', CT: 'Chhattisgarh',
  DD: 'Daman and Diu', DH: 'Dadra and Nagar Haveli and Daman and Diu',
  DN: 'Dadra and Nagar Haveli', DL: 'Delhi', GA: 'Goa', GJ: 'Gujarat',
  HP: 'Himachal Pradesh', HR: 'Haryana', JH: 'Jharkhand', JK: 'Jammu and Kashmir',
  KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MH: 'Maharashtra',
  ML: 'Meghalaya', MN: 'Manipur', MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland',
  OD: 'Odisha', OR: 'Odisha', PB: 'Punjab', PY: 'Puducherry', RJ: 'Rajasthan',
  SK: 'Sikkim', TG: 'Telangana', TS: 'Telangana', TN: 'Tamil Nadu', TR: 'Tripura',
  UK: 'Uttarakhand', UT: 'Uttarakhand', UP: 'Uttar Pradesh', WB: 'West Bengal',
}
