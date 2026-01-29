import useAuthStore from "@/store/auth";
import { ContactsParams, ContactsRes } from "@/types/contacts";
import { useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const useContacts = ({
  enabled = true,
  contactType,
  ...params
}: ContactsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["contacts_persion", contactType, params],
    queryFn: () =>
      baseApi
        .get<ContactsRes[]>(`/supervisor/contacts/${contactType}`, { params })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
