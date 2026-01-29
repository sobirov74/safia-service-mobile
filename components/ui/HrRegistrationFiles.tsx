import { baseURL } from "@/api/base_url";
import { FilesRes } from "@/types/base";
import { useRouter } from "expo-router";
import { FlatList, TouchableOpacity, View } from "react-native";
import { BaseImage } from "../BaseImage";
import Typography from "../Typography";

interface Props {
  files: FilesRes[];
}
type FileKind = "image" | "pdf" | "other";

type AppFile = FilesRes & {
  url: string;
  kind: FileKind;
};

const getFileKindFromPath = (path: string): FileKind => {
  const lower = path.toLowerCase();

  if (/\.(png|jpe?g|gif|webp|bmp|heic)$/.test(lower)) {
    return "image";
  }
  if (lower.endsWith(".pdf")) {
    return "pdf";
  }
  return "other";
};

const normalizeFiles = (rawFiles: FilesRes[]): AppFile[] =>
  rawFiles.map((f) => ({
    ...f,
    url: f.file_path,
    kind: getFileKindFromPath(f.file_path),
  }));

const HrRegistrationFiles = ({ files }: Props) => {
  const router = useRouter();
  const appFiles = normalizeFiles(files);

  const openFile = (file: AppFile) => {
    // simplest: just open URL in browser
    router.push({
      pathname: "/hr-registration/file-preview",
      params: { uri: `${baseURL}/base/${file.file_path}` },
    });
  };

  const renderItem = ({ item }: { item: AppFile }) => (
    <TouchableOpacity
      style={
        {
          // flexDirection: "row",
          // padding: 12,
          // borderBottomWidth: 1,
          // borderColor: "#eee",
          // alignItems: "center",
        }
      }
      onPress={() => openFile(item)}
    >
      {item.kind === "image" ? (
        <BaseImage
          source={item.url}
          enablePreview
          style={{ width: 60, height: 60, borderRadius: 8, marginRight: 10 }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={{
            width: 60,
            height: 60,
            borderRadius: 8,
            marginRight: 10,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#ccc",
          }}
        >
          <Typography>{item.kind === "pdf" ? "PDF" : "FILE"}</Typography>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={appFiles}
        keyExtractor={(e) => e.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default HrRegistrationFiles;
