import { MainButton } from "@/components/Button";
import { PageContainer } from "@/components/Container";
import MainHeader from "@/components/Header";
import { baseColors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { ChatTypes } from "@/types/chats";
import { Slot, usePathname, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";

const ChatSections = Object.keys(ChatTypes);
const ChatsLayout = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const handleSelectSphere = (e: ChatTypes) => {
    router.navigate({
      pathname: `/(tabs)/chats/${e}` as any,
      params: { deps: e },
    });
  };

  return (
    <PageContainer hasFlatlist>
      <MainHeader title={t("chat")} hasBackBtn={false} />

      <View
        style={{
          paddingBottom: 20,
          paddingHorizontal: 12,
          backgroundColor: isDark ? baseColors.black800 : baseColors.white,
        }}
      >
        <FlatList
          horizontal
          style={{ marginTop: 12 }}
          showsHorizontalScrollIndicator={false}
          data={ChatSections}
          keyExtractor={(_, idx) => `${idx}`}
          renderItem={({ item }) => {
            const active =
              pathname.includes(item) ||
              (pathname === "/chats" && item === ChatTypes.all);
            return (
              <MainButton
                variant={active ? "primary" : "secondary"}
                title={t(item)}
                onPress={() => handleSelectSphere(item as ChatTypes)}
                style={{ marginRight: 12, paddingVertical: 2 }}
              />
            );
          }}
        />
      </View>
      <Slot initialRouteName="all" />
    </PageContainer>
  );
};

export default ChatsLayout;
