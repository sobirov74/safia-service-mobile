import useAuthStore from "@/store/auth";
import {
  BookingOfficesParams,
  BookingOfficesRes,
  BookingRequestBody,
  BookingRequestParams,
  BookingRequestRes,
  BookingRequestsParams,
  BookingRoomsParams,
  BookingRoomsRes,
  BookingTimeParams,
  BookingTimesRes,
} from "@/types/booking";
import { useMutation, useQuery } from "@tanstack/react-query";
import baseApi from "./base_api";

export const bookingRequestMutation = () => {
  return useMutation({
    mutationKey: ["bookings_request_mutation"],
    mutationFn: async (body: BookingRequestBody) => {
      const { data } = await baseApi.post(
        "/marketing/api/v1/booking/reservations",
        body
      );
      return data;
    },
  });
};

export const getMyBookingRequests = ({
  enabled = true,
  ...params
}: BookingRequestsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["booking-my-requests", params],
    queryFn: () =>
      baseApi
        .get<BookingRequestRes[]>("/marketing/api/v1/booking/my-reservations", {
          params,
        })
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const getMyBookingRequest = ({
  enabled = true,
  id,
}: BookingRequestParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bookings-my-request", id],
    queryFn: () =>
      baseApi
        .get<BookingRequestRes[]>(
          `/marketing/api/v1/booking/reservations/${id}`
        )
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useBookingOffices = ({ enabled = true }: BookingOfficesParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bookings-offices"],
    queryFn: () =>
      baseApi
        .get<BookingOfficesRes[]>("/marketing/api/v1/booking/offices")
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useBookingRooms = ({ enabled = true, id }: BookingRoomsParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bookings-rooms", id],
    queryFn: () =>
      baseApi
        .get<BookingRoomsRes[]>(`/marketing/api/v1/booking/offices/${id}/rooms`)
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};

export const useBookingTimes = ({
  enabled = true,
  id,
  ...params
}: BookingTimeParams) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["bookings-times", id, params],
    queryFn: () =>
      baseApi
        .get<BookingTimesRes>(
          `/marketing/api/v1/booking/rooms/${id}/schedule`,
          { params }
        )
        .then(({ data: response }) => response),
    enabled: !!token && enabled,
  });
};
