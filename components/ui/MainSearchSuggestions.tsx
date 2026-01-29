import SearchIcon from "@/assets/icons/search.svg";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import {
  AutocompleteDropdown,
  AutocompleteDropdownItem,
  IAutocompleteDropdownProps,
} from "react-native-autocomplete-dropdown";

interface Props extends IAutocompleteDropdownProps {
  loading?: boolean;
  onFocus?: () => void;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  dataSet: AutocompleteDropdownItem[] | null;
}

const MainSearchSuggestions = ({ loading, placeholder, ...others }: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const { t } = useTranslation();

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
        suggestionsListContainerStyle={{ top: 50 }}
        textInputProps={{ placeholder }}
        containerStyle={{ width: "100%" }}
        ChevronIconComponent={<View />}
        clearOnFocus={false}
        closeOnBlur={true}
        emptyResultText={t("empty_list")}
        closeOnSubmit={false}
        enableLoadingIndicator
        debounce={600}
        {...others}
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

export default MainSearchSuggestions;

const styles = StyleSheet.create({});
