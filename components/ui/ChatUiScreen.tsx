import { baseURL } from "@/api/base_url";
import { getChats } from "@/api/chats";
import EmptyList from "@/components/EmptyList";
import Typography from "@/components/Typography";
import WhiteContainer from "@/components/WhiteContainer";
import { blockShadow } from "@/constants/block-shadow";
import { baseColors, Colors } from "@/constants/Colors";
import { useProgressViewOffset } from "@/hooks/useProgressView";
import { ChatsRes, ChatTypes } from "@/types/chats";
import {
  DARK_MODE_COLORS,
  getAvatarName,
  LIGHT_MODE_COLORS,
} from "@/utils/chats";
import queryClient from "@/utils/query-client";
import { dateTimeFormatWeb } from "@/utils/vars";
import dayjs from "dayjs";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import Loading from "../Loader";

interface Props {
  chat_type?: ChatTypes;
}

const ChatUiScreen = ({ chat_type }: Props) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const router = useRouter();
  const colors = isDark ? DARK_MODE_COLORS : LIGHT_MODE_COLORS;
  const progressOffset = useProgressViewOffset();

  const { data, isFetching, refetch, isLoading } = getChats({
    ...(chat_type !== ChatTypes.all && { chat_type }),
  });

  const handleNavigate = (item: ChatsRes) => {
    if (!!item.unread_count) queryClient.removeQueries({ queryKey: ["chats"] });
    router.push({
      pathname: `/chats/[chat_id]`,
      params: {
        chat_id: item.chat_id || "null",
        chat_type,
        title: item.title,
      },
    });
  };

  return (
    <>
      <Loading visible={isLoading} />
      <WhiteContainer style={{ flex: 1 }}>
        <FlatList
          data={data?.items}
          initialNumToRender={10}
          progressViewOffset={progressOffset}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={!data?.items?.length && { flex: 1 }}
          ListEmptyComponent={<EmptyList />}
          keyExtractor={(e, idx) => e.title + idx}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} />
          }
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => handleNavigate(item)}
              style={[
                {
                  backgroundColor: isDark
                    ? baseColors.black600
                    : baseColors.baseBg,
                },
                styles.pressable,
              ]}
            >
              <View style={[styles.avaBlock, blockShadow]}>
                {!!item.unread_count && (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: Colors[colorScheme || "dark"].danger,
                      },
                    ]}
                  >
                    <Typography style={styles.badgeText}>
                      {item.unread_count > 99 ? 99 : item.unread_count}
                    </Typography>
                  </View>
                )}
                {!!item.avatar_url ? (
                  <View style={styles.middleBlock}>
                    <Image
                      source={{ uri: `${baseURL}/base/${item.avatar_url}` }}
                      style={styles.avatar}
                    />
                  </View>
                ) : (
                  <View
                    style={[
                      { backgroundColor: colors[index % colors.length] },
                      styles.avatarTxt,
                      blockShadow,
                    ]}
                  >
                    <Typography>{getAvatarName(item.title)}</Typography>
                  </View>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Typography ellipsizeMode="tail" numberOfLines={1}>
                  {item.title}
                </Typography>

                <Typography
                  type="secondary"
                  ellipsizeMode="tail"
                  numberOfLines={1}
                  style={{ fontSize: 14 }}
                >
                  {item.description}
                </Typography>

                <Typography style={{ fontSize: 12, marginTop: 8 }}>
                  {dayjs(item.created_at).format(dateTimeFormatWeb)}
                </Typography>
              </View>
            </Pressable>
          )}
        />
      </WhiteContainer>
    </>
  );
};

export default ChatUiScreen;

const styles = StyleSheet.create({
  avaBlock: {
    position: "relative",
    width: 66,
    alignSelf: "flex-start",
    height: 66,
    borderRadius: 16,
    // backgroundColor: "red",
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    zIndex: 10,
    borderRadius: 30,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: { fontSize: 10, textAlign: "center", color: baseColors.white },
  pressable: {
    borderRadius: 20,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    position: "relative",
    marginBottom: 12,
  },
  middleBlock: {
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    width: "100%",
    height: "100%",
    zIndex: 4,
  },

  avatar: {
    height: "100%",
    width: "100%",
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    alignSelf: "center",
  },
  avatarTxt: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    position: "relative",

    minHeight: 66,
    minWidth: 66,
    borderRadius: 16,
    overflow: "hidden",
    textAlign: "center",
    flex: 1,
    maxWidth: 66,
  },
});
