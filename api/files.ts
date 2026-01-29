import { Times } from "@/utils/times";
import { useMutation } from "@tanstack/react-query";
import baseApi from "./base_api";

export const filesMutation = () => {
  return useMutation({
    mutationKey: ["files_mutation"],
    mutationFn: async (body: any[]) => {
      const formData = new FormData();

      body?.forEach((item) => {
        const filename = item?.split("/")?.pop() || `photo.png`;
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : "image/jpeg";
        formData.append("files", { uri: item, name: filename, type } as any);
      });
      const { data } = await baseApi.post(
        "/base/api/v1/files/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          timeout: Times.MINUTE * 2,
        }
      );
      return data as { file_paths: string[] };
    },
  });
};
