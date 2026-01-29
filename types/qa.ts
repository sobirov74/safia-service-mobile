export interface QaCategoriesRes {
  id: string;
  title: string;
  status: number;
}

export interface QaCategoriesParams {
  status?: number;
  enabled?: boolean;
}

export interface QaRes {
  id: string;
  question: string;
  images: string[];
  status: number;
}

export interface QaByIdRes {
  question: string;
  answer_body: string;
  images: string[];
  category_id: string;
  status: number;
  id: string;
}

export interface QaParams {
  category_id: string;
  enabled?: boolean;
  status: number;
}
