import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import WhiteContainer from "@/components/WhiteContainer";
import { AllRequestLocations, RequestOrderBy } from "@/types/all-requests";
import { useRouter } from "expo-router";

import { FlatList, RefreshControl, useColorScheme } from "react-native";

export type SortingTypes = {
  name: string;
  value: RequestOrderBy;
};

type Props = {
  data: AllRequestLocations[] | undefined;
  refetch?: () => void;
  loading: boolean;
};

const MasterRequestPage = ({ data, refetch, loading }: Props) => {
  const router = useRouter();
  const colorScheme = useColorScheme();

  return (
    <>
      <PageContainer hasFlatlist>
        <WhiteContainer style={{ height: "100%" }}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={data}
            initialNumToRender={10}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(e) => e.id}
            refreshControl={
              <RefreshControl refreshing={loading} onRefresh={refetch} />
            }
            renderItem={({ item }) => (
              <MastersOrderItem
                colorScheme={colorScheme}
                onNavigate={() =>
                  router.push({
                    pathname: "/accept-request",
                    params: { id: item.id },
                  })
                }
                departmentName={item.category?.name || ""}
                data={item}
              />
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default MasterRequestPage;
