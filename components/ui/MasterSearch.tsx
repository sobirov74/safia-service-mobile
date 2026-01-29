import { useMasterRequestSearch } from "@/api/all-requests";
import { getMe } from "@/api/me";
import useDebounce from "@/hooks/useDebounce";
import { masterUrls } from "@/utils/spheres";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import WhiteContainer from "../WhiteContainer";
import MainSearchSuggestions from "./MainSearchSuggestions";

const MasterSearch = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { data: me } = getMe({});
  const master = me?.master?.at(0);
  const department_id = master?.department_id || "";
  const [search, setSearch] = useDebounce("");
  const { data, isLoading, refetch } = useMasterRequestSearch({
    url: `${masterUrls[department_id]?.url}/search`,
    master_id: master?.id,
    enabled: search.length > 2,
    ...(search && { search }),
  });

  return (
    <WhiteContainer style={{ paddingTop: 16, paddingHorizontal: 8 }}>
      <MainSearchSuggestions
        placeholder={t("search_all")}
        onFocus={() => refetch()}
        onChangeText={(e) => setSearch(e)}
        loading={isLoading}
        onSelectItem={(item) =>
          !!item &&
          router.push({
            pathname: "/show-master-request",
            params: { id: item.id },
          })
        }
        dataSet={
          data?.map((item) => ({
            title: `${item.request_num} - ${item.branch_name}`,
            id: item.id,
          })) || []
        }
      />
    </WhiteContainer>
  );
};

export default MasterSearch;
