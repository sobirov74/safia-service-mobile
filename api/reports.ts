import useAuthStore from "@/store/auth";
import { ReportsBody } from "@/types/reports";
import { useMutation, useQuery } from "@tanstack/react-query";

import * as FileSystem from "expo-file-system";
import baseApi from "./base_api";

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(",")[1]; // remove mime prefix
      resolve(base64);
    };

    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const saveBlobToFile = async (blob: Blob, fileName: string) => {
  const base64 = await blobToBase64(blob);

  const fileUri = FileSystem.documentDirectory + fileName;

  await FileSystem.writeAsStringAsync(fileUri, base64, {
    encoding: FileSystem.EncodingType.Base64,
  });

  return fileUri;
};

export const useReports = ({ enabled = true, ...params }: ReportsBody) => {
  const { token } = useAuthStore();
  return useQuery({
    queryKey: ["reports", params],
    queryFn: async () => {
      const response = await baseApi.post(
        "/video-revision/reports/generate",
        params,
        {
          responseType: "blob",
        },
      );

      const blob = response.data;

      const fileName = blob._data?.name ?? `report-${Date.now()}.xlsx`;

      const uri = await saveBlobToFile(blob, fileName);

      return uri;
    },
    enabled: !!token && enabled,
  });
};

export const useReportsMutation = () => {
  return useMutation({
    mutationKey: ["reports_mutation"],
    mutationFn: async (body: ReportsBody) => {
      const { data } = await baseApi.post(
        "/video-revision/reports/generate",
        body,
      );
      return data;
    },
  });
};
