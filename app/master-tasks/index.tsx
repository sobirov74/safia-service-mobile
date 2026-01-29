import { PageContainer } from "@/components/Container";
import EmptyList from "@/components/EmptyList";
import MastersOrderItem from "@/components/ui/MastersOrderItem";
import WhiteContainer from "@/components/WhiteContainer";
import { RequestOrderBy } from "@/types/all-requests";
import { ItTasksRes } from "@/types/it";
import { useRouter } from "expo-router";

import { FlatList, RefreshControl, useColorScheme } from "react-native";

export type SortingTypes = {
  name: string;
  value: RequestOrderBy;
};

type Props = {
  data: ItTasksRes[] | undefined;
  isRefetching: boolean;
  refetch: () => void;
};

const MasterTaskPage = ({ data, isRefetching, refetch }: Props) => {
  const router = useRouter();
  const colorScheme = useColorScheme();

  return (
    <>
      <PageContainer hasFlatlist>
        <WhiteContainer style={{ height: "100%" }}>
          <FlatList
            data={data}
            refreshControl={
              <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
            }
            ListEmptyComponent={<EmptyList />}
            renderItem={({ item }) => (
              <MastersOrderItem
                colorScheme={colorScheme}
                onNavigate={() =>
                  router.push({
                    pathname: `/show-master-request`,
                    params: { id: item.id, is_task: "true" },
                  })
                }
                departmentName={item.created_by_name || ""}
                data={item}
                label={`№${item.number}`}
              />
            )}
          />
        </WhiteContainer>
      </PageContainer>
    </>
  );
};

export default MasterTaskPage;
