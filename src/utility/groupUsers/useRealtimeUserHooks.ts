import { RefObject } from "react";
import { StompdappApi } from "../stomp/stompdappApi";
import { useStompdappSubscription } from "../stomp/useStompdappSubscription";
import { GroupUsersContextData } from "./groupUserContext";

export function useRealtimeUserHooks(
  groupId: number,
  ref: RefObject<GroupUsersContextData>,
) {
  useStompdappSubscription(StompdappApi.groupUserAdded(groupId), (msg) => {
    ref.current?.refresh(false);
  });

  useStompdappSubscription(StompdappApi.groupUserUpdated(groupId), () => {
    ref.current?.refresh(false);
  });

  useStompdappSubscription(StompdappApi.groupUserRemoved(groupId), () => {
    ref.current?.refresh(false);
  });
}
