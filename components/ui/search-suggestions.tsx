import { getDepartments } from "@/api/departments";
import SearchIcon from "@/assets/icons/search.svg";
import { baseColors } from "@/constants/Colors";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useColorScheme, View } from "react-native";
import { AutocompleteDropdown } from "react-native-autocomplete-dropdown";

const SearchSuggestions = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { isLoading, data, refetch } = getDepartments({
    status: 1,
    enabled: false,
  });
  return (
    <View
      style={{
        position: "relative",
        alignItems: "center",
        flexDirection: "row",
        height: 42,
        width: "100%",
      }}
    >
      <AutocompleteDropdown
        inputContainerStyle={{
          paddingLeft: 38,
          width: "100%",
          borderRadius: 20,
          backgroundColor: isDark ? baseColors.black600 : baseColors.baseBg,
        }}
        suggestionsListContainerStyle={{ top: 30 }}
        textInputProps={{ placeholder: t("search_services") }}
        containerStyle={{ width: "100%" }}
        ChevronIconComponent={<View />}
        clearOnFocus={false}
        onFocus={() => refetch()}
        closeOnBlur={true}
        emptyResultText={t("empty_list")}
        closeOnSubmit={false}
        loading={isLoading}
        onSelectItem={(item: any) =>
          !!item &&
          router.push({
            pathname: `${item?.code}` as any,
            params: { id: item.id },
          })
        }
        dataSet={
          data?.map((item) => ({
            code: item.code,
            title: t(item.name),
            id: item.id,
          })) || []
        }
      />
      <SearchIcon
        style={{
          position: "absolute",
          zIndex: 4,
          left: 12,
        }}
        color={baseColors.primary}
      />
    </View>
  );
};

export default SearchSuggestions;
