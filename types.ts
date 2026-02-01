export interface FairLocation {
  id: string;
  nameZh: string;
  nameEn: string;
  region: 'Hong Kong' | 'Kowloon' | 'New Territories';
  imageUrl?: string;
  pdfUrl?: string;
}

export type ViewState = 'LIST' | 'DETAIL';