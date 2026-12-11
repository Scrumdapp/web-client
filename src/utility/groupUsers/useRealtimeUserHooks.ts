import { RefObject } from "react";
import { StompdappApi } from "../stomp/stompdappApi";
import { useStompdappSubscription } from "../stomp/useStompdappSubscription";
import { GroupUsersContextData } from "./groupUserContext";

export function useRealtimeUserHooks(
  groupId: number,
  ref: RefObject<GroupUsersContextData>,
) {
  useStompdappSubscription(StompdappApi.groupUserAdded(groupId), () => {
    ref.current?.refresh();
  });

  useStompdappSubscription(StompdappApi.groupUserUpdated(groupId), () => {
    ref.current?.refresh();
  });

  useStompdappSubscription(StompdappApi.groupUserRemoved(groupId), () => {
    ref.current?.refresh();
  });
}
