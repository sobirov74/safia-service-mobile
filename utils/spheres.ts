import { Href } from "expo-router";

export interface SphereType {
  label: string;
  value: string;
  url: string;
  page: Href;
}

interface DeptType {
  url: string;
  item_url: string;
  dept_name: string;
  counts_url: string;
  task_url?: string;
  comment_url?: string;
}

export const itDepartmentId = "fcb01995-8a7a-4bbd-9df2-0a763cbb348f";
export const arsRetailDepartmentId = "4fa9abe4-4c47-4233-966e-4d0e3c7974e8";
export const arsFactoryDepartmentId = "1c276af9-c7c6-4c77-8a10-26e8e20973a6";

export const masterUrls: Record<string, DeptType> = {
  [arsFactoryDepartmentId]: {
    url: "/arc/api/v1/requests/factory/master/locations",
    item_url: "/arc/api/v1/requests/factory",
    dept_name: "ars_factory",
    counts_url: "/arc/api/v1/requests/factory/mobile/count",
  },
  [arsRetailDepartmentId]: {
    url: "/arc/api/v1/requests/retail/master/locations",
    item_url: "/arc/api/v1/requests/retail",
    dept_name: "ars_retail",
    counts_url: "/arc/api/v1/requests/retail/mobile/count",
  },
  [itDepartmentId]: {
    dept_name: "it",
    url: "/it/api/v1/requests/master/locations",
    item_url: "/it/api/v1/requests",
    counts_url: "/it/api/v1/requests/mobile/count",
    task_url: "/it/api/v1/tasks",
    comment_url: "/it/api/v1/requests/comments",
  },
  ["ff3fafc2-f230-43dc-9a3a-644befc5f88a"]: {
    dept_name: "inv_retail",
    url: "/it/api/v1/requests/master/locations",
    item_url: "/it/api/v1/requests/master/locations",
    counts_url: "/it/api/v1/requests/mobile/count",
  },
  ["cbdc8e22-8b3a-4c1c-9c2e-9074df1e3e48"]: {
    dept_name: "inv_factory",
    url: "/it/api/v1/requests/master/locations",
    item_url: "/it/api/v1/requests/master/locations",
    counts_url: "/it/api/v1/requests/mobile/count",
  },
};

const spheres: SphereType[] = [
  {
    label: "ars_retail",
    value: "1",
    url: "/arc/api/v1/requests/retail/mobile/my",
    page: "/ars-retail",
  },
  {
    label: "inv_retail",
    value: "2",
    url: "/inventory/api/v1/retail/requests/mobile/my",
    page: "/inventory-retail",
  },
  {
    label: "it",
    value: "3",
    url: "/it/api/v1/requests/mobile/my",
    page: "/it",
  },
  {
    label: "marketing",
    value: "4",
    url: "/marketing/api/v1/marketing-requests/mobile/my",
    page: "/marketing",
  },
  // { label: "price_sheet", value: "5", url: "" },
  {
    label: "logystics",
    value: "6",
    url: "/marketing/api/v1/truck-requests/mobile/my",
    page: "/logystics",
  },
  {
    label: "hr_registration",
    value: "7",
    url: "/hr/api/v1/hr-requests/mobile/my",
    page: "/hr-registration",
  },
  {
    label: "cctv",
    value: "8",
    url: "/marketing/api/v1/video-requests/mobile/my",
    page: "/cctv",
  },
  {
    label: "coins",
    value: "9",
    url: "/marketing/api/v1/coin-requests/mobile/my",
    page: "/coins",
  },
  {
    label: "hr_form",
    value: "10",
    url: "/hr/api/v1/uniform-requests/mobile/my",
    page: "/hr-forms",
  },
  { label: "bar", value: "11", url: "/bar/tickets/mobile/my", page: "/bar" },
  // { label: "staff", value: "12", url: "" },
  {
    label: "ars_factory",
    value: "13",
    url: "/arc/api/v1/requests/factory/mobile/my",
    page: "/ars-factory",
  },
  {
    label: "inv_factory",
    value: "14",
    url: "/inventory/api/v1/factory/requests/mobile/my",
    page: "/inventory-factory",
  },
  {
    label: "transportation",
    value: "15",
    url: "/transportation/orders/mobile/my",
    page: "/transportations",
  },
  {
    label: "menu_requests",
    value: "16",
    url: "/transportation/menu-orders/mobile/my",
    page: "/menu",
  },
  {
    label: "concerns",
    value: "17",
    url: "/concerns/api/v1/requests/my",
    page: "/concerns",
  },
  {
    label: "training_requests",
    value: "18",
    url: "/video-revision/training-requests/",
    page: "/training",
  },
  {
    label: "dispatches",
    value: "19",
    url: "/dispatch/api/v1/tickets/",
    page: "/dispatches",
  },
];

export default spheres;
