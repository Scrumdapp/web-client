import { createContext } from "react";
import { GroupUser } from "../../js/models/group";
import { EventChannel } from "../../js/events/eventChannel";

export class GroupUsersContextData {
  users: GroupUser[] | null = null;
  refresh: (cache?: boolean) => Promise<GroupUser[]>;

  readonly usersUpdated = new EventChannel<GroupUser[]>();

  constructor(refresh: (cache?: boolean) => Promise<GroupUser[]>) {
    this.refresh = refresh;
  }

  setRefresh(refresh: (cache?: boolean) => Promise<GroupUser[]>) {
    this.refresh = refresh;
  }
}

export const groupUserContext = createContext<GroupUsersContextData | null>(
  null,
);
