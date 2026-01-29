import { BasePaginateParams } from "./base";

export type TaskerSpheres = "factory" | "retail";

export interface DailyTaskParams {
  enabled?: boolean;
  branch_id: string;
  tz?: string;
}

export interface DailyTaskOneParams {
  id: string;
  tz?: string;
  branch_id?: string;
  enabled?: boolean;
}

export interface DailyTasksRes {
  id: string;
  name: string;
  status: number;
  start_time: string;
  finish_time: string;
}

export type ResultTypeLabel = "success" | "failure";

export interface ResultTypes {
  optional?: {
    optional: boolean;
    text: boolean;
    image: boolean;
    video: boolean;
    audio: boolean;
    any: boolean;
  };
  required?: {
    optional: boolean;
    text: boolean;
    image: boolean;
    video: boolean;
    audio: boolean;
    any: boolean;
  };
}

export interface DailyTask {
  id?: string;
  checklist_id?: string;
  title?: string;
  description?: string;
  standard?: {};
  result_types?: Record<ResultTypeLabel, ResultTypes>;
  score?: string;
  percent?: string;
  position?: number;
  is_active?: boolean;
  status?: number;
  results?: {
    id: string;
    task_id: string;
    branch_id: string;
    branch_name: string;
    mark: string;
    image: string[];
    video: string[];
    audio: string[];
    comments?: string;
    status: number;
    user_id: string;
    user_name: string;
    shift: number;
  };
}

export interface DailyTaskRes {
  id: string;
  type_id: string;
  type_name: string;
  name: string;
  start_time: string;
  finish_time: string;
  repeat_type?: {};
  start_date: string;
  end_date: string;
  description: string;
  defrosing: boolean;
  is_active: boolean;
  created_at: string;
  branches?: [{}];
  tasks: DailyTask[];
  logs?: {
    id: string;
    branch_id: string;
    branch_name: string;
    created_at: string;
    user_id: string;
    user_name: string;
    entity_id: string;
    entity_name: string;
    action: string;
    changes: {};
  }[];
}
type FilesType = { image?: string[]; video?: string[]; audio?: string[] };

export interface TaskBody {
  task_id: string;
  branch_id: string;
  branch_name: string;
  image?: string[];
  video?: string[];
  audio?: string[];
  comments?: string;
  status?: number;
  shift?: number;
  tz?: string;
  sphere: TaskerSpheres;
  create?: boolean;
}

export interface DailyTaskTypesParams {
  enabled?: boolean;
  is_active?: boolean;
  sphere: TaskerSpheres;
  in_mobile?: boolean;
}

export interface TaskerTypesRes {
  id?: string;
  name: string;
  role_id?: string;
  role_name?: string;
  department_id?: string;
  department_name?: string;
  description?: string;
  position?: number;
  is_active?: boolean;
  in_mobile?: boolean;
}

export interface RatingParams extends BasePaginateParams {
  sphere: TaskerSpheres;
  country_id: string;
  type_id?: string;
  days?: number;
  disable_pagination?: boolean;
}

export interface RatingRes {
  name: string;
  latitude: number;
  longitude: number;
  status: number;
  id: string;
  country_id: string;
  is_factory: boolean;
  rating: number;
}

export interface FeedbackNewParams {
  branch_id: string;
  tz?: string;
  enabled?: boolean;
}
export interface FeedbackNewRatingParams {
  branch_id: string;
  type_id: string;
  created_at: string;
  enabled?: boolean;
}
export interface FeedbackArchieveParams {
  branch_id: string;
  id: string;
  created_at: string;
  enabled?: boolean;
}

export interface FeedbackNewRatingRes {
  checklists?: {
    branch_id: string;
    checklist_name: string;
    checklist_id: string;
    rating: number;
  }[];
  average_rating: number;
}

export interface FeedbackNewRes {
  task_types?: {
    date: string;
    id: string;
    name: string;
    feedback_deadline: string;
    rating: number;
  }[];
  average_rating: number;
}

export interface TopMinusesRes {
  id: string;
  name: string;
  count: number;
}

export interface FeedbackArchievesRes {
  task_types: {
    id: string;
    name: string;
    feedback_deadline: string;
    rating: number;
  }[];
  average_rating: number;
}

export interface FeedbackArchieveRes {
  branch_id: string;
  branch_name: string;
  created_at: string;
  name: string;
  rating: string;

  results?: {
    comment: string;
    created_at: string;
    feedback: string;
    feedback_files?: { image?: string[] };
    warning: string;
    files?: {
      result: {
        image?: string[];
        video?: string[];
        audio?: string[];
      };
    };
    id: string;
    result: string;
    status: number;
    task_name: string;
    user_name: string;
    result_types?: {
      success?: {
        optional?: {
          optional: boolean;
          text: boolean;
          image: boolean;
          video: boolean;
          audio: boolean;
          any: boolean;
        };
        required?: {
          optional: boolean;
          text: boolean;
          image: boolean;
          video: boolean;
          audio: boolean;
          any: boolean;
        };
      };
    };
  }[];
  status: null;
  type_id: string;
  user_name: string;
}

export interface FeedbackTopMinusesParams {
  branch_id: string;
  start_date: string;
  finish_date: string;
  enabled?: boolean;
}

export interface FeedbackTopMinusesResultsParams {
  branch_id: string;
  task_id: string;
  start_date: string;
  finish_date: string;
  enabled?: boolean;
}

export interface FeedbackTopMinusesResultsRes {
  id: string;
  task_id: string;
  branch_id: string;
  branch_name: string;
  mark: string;
  files?: {
    result: { image?: string[]; video?: string[]; audio?: string[] };
  };
  comments?: {
    result?: string;
  };
  deadlines: {
    feedback?: string;
  };
  status: number;
  user_id: string;
  user_name: string;
  shift: number;
  created_at: string;
}
export interface FeedbackArchieveItemsParams {
  branch_id: string;
  id: string;
  start_date: string;
  finish_date: string;
  enabled?: boolean;
}

export interface FeedbackArchieveItemsRes {
  average_rating: number;
  checklists: Record<
    string,
    {
      average_rating: number;
      checklists: {
        id: string;
        name: string;
        rating: number;
        warnings_count: number;
      }[];
    }
  >;
}

export interface FeedbackArchieveBody {
  id: string;
  comments?: string;
  image?: string[];
  video?: string[];
  audio?: string[];
  tz?: string;
  sphere: TaskerSpheres;
  status?: number;
}

export interface TaskerMainResultsRes {
  daily_tasks?: {
    completed_percentage: number;
    checklist_finish_time: string;
  };
  task_types_for_feedback?: {
    date: string;
    id: string;
    name: string;
    feedback_deadline: string;
  }[];
  average_rating: number;
}

export interface TaskerMainResultsParams {
  tz?: string;
  branch_id: string;
  enabled?: boolean;
}

export enum AuditorStatus {
  new,
  passed,
  not_passed,
  missed,
  warning,
}
