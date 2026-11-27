export interface OpportunityRecord {
  'Opportunity ID': string;
  Organisation: string;
  Opportunity: string;
  'Activity description': string;
  'Primary category': string;
  'Other categories': string;
  'Matching skills / attributes': string;
  'Interests to match': string;
  'Experience level (draft)': string;
  'Training / support': string;
  'Essential requirements': string;
  'Requirements to confirm': string;
  'Physical considerations': string;
  'Commitment / availability': string;
  Location: string;
  'Contact details': string;
  'Information status': string;
  Notes: string;
}

export interface OpportunitiesDataset {
  status: string;
  opportunities: OpportunityRecord[];
}

export interface OpportunityMatch {
  opportunity: OpportunityRecord;
  score: number;
  matchReasons: string[];
  detailsToConfirm: string[];
  physicalFlags: string[];
  checkFlags?: string[];
}
