import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import WhiteContainer from "@/components/WhiteContainer";
import { AllRequestLocations, RequestOrderBy } from "@/types/all-requests";
import { useLocalSearchParams, useRouter } from "expo-router";

import { FlatList, RefreshControl, useColorScheme } from "react-native";
import { Params } from "./_layout";

export type SortingTypes = {
  name: string;
  value: RequestOrderBy;
};

type Props = {
  data: AllRequestLocations[] | undefined;
  refetch?: () => void;
  loading: boolean;
};

const MasterRequestPage = ({ data, loading, refetch }: Props) => {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { filter, is_task } = useLocalSearchParams<Params>();

  return (
    <>
      <PageContainer hasFlatlist>
        <WhiteContainer style={{ height: "100%" }}>
          <FlatList
            data={data}
            ListEmptyComponent={<EmptyList />}
            keyExtractor={(e) => e.id}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={loading} onRefresh={refetch} />
            }
            renderItem={({ item }) => (
              <MastersOrderItem
                colorScheme={colorScheme}
                onNavigate={() =>
                  router.push({
                    pathname: `/show-master-request`,
                    params: { id: item.id, ...(!!is_task && { is_task }) },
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
