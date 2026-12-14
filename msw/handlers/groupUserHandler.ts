import { GroupUser, PatchGroupUser } from "../../src/js/models/group";
import { userData } from "./userHandlers";
import { http, HttpResponse } from "msw";
import { stompTopics } from "../stomp/stompTopics";

export const groupUserData: GroupUserCollection[] = [
  createGroupCollection(1, [1, 2, 3, 4, 5, 6]),
  createGroupCollection(2, [2, 3]),
  createGroupCollection(3, [3, 4]),
  createGroupCollection(4, [4, 5]),
];

function createGroupCollection(
  groupId: number,
  userIds: number[],
): GroupUserCollection {
  const r: GroupUser[] = [];
  for (const userId of userIds) {
    const user = userData.find((it) => it.id == userId);
    if (!user) continue;
    r.push({
      user_id: userId,
      group_id: groupId,
      first_name: user.first_name,
      last_name: user.last_name,
      is_ghost: false,
    });
  }
  return {
    groupId,
    users: r,
  };
}

const randomFirstNames = ["Ash", "Avocato", "Little", "Clarence", "Tribore"];
const randomLastNames = ["Graven", "Cato", "Bow", "Lord", "Menendez"];

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Adds a random user to the group and publishes the users.added stomp event.
 * Prefers mock users that aren't in the group yet, otherwise makes one up.
 */
export function addRandomGroupUser(groupId: number): GroupUser {
  let group = groupUserData.find((it) => it.groupId == groupId);
  if (!group) {
    group = { groupId, users: [] };
    groupUserData.push(group);
  }

  const memberIds = new Set(group.users.map((it) => it.user_id));
  const candidates = userData.filter((it) => !memberIds.has(it.id));

  let user: GroupUser;
  if (candidates.length > 0) {
    const picked = pick(candidates);
    user = {
      user_id: picked.id,
      group_id: groupId,
      first_name: picked.first_name,
      last_name: picked.last_name,
      is_ghost: false,
    };
  } else {
    const maxId = Math.max(
      0,
      ...userData.map((it) => it.id),
      ...groupUserData.flatMap((g) => g.users.map((it) => it.user_id)),
    );
    user = {
      user_id: maxId + 1,
      group_id: groupId,
      first_name: pick(randomFirstNames),
      last_name: pick(randomLastNames),
      is_ghost: false,
    };
  }

  group.users.push(user);
  stompTopics.groupUserAdded(user);
  return user;
}

export const groupUserHandler = [
  http.get("/api/groups/:gid/users", ({ params }) => {
    const group = groupUserData.find(
      (it) => it.groupId == parseInt(params.gid as string),
    );
    if (group) {
      return HttpResponse.json(group.users);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "GROUP_NOT_FOUND",
        titleTranslationKey: "errors.group.notFound.title",
        descriptionTranslationKey: "errors.group.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),
  http.post("/api/groups/:gid/users", ({ params }) => {
    const group = groupUserData.find(
      (it) => it.groupId == parseInt(params.gid as string),
    );
    if (group) {
      return HttpResponse.json(group.users);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "GROUP_NOT_FOUND",
        titleTranslationKey: "errors.group.notFound.title",
        descriptionTranslationKey: "errors.group.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),
  http.get("/api/groups/:gid/users/:uid", ({ params }) => {
    const group = groupUserData.find(
      (it) => it.groupId == parseInt(params.gid as string),
    );
    if (!group) {
      return HttpResponse.json(
        {
          status: 404,
          code: "GROUP_NOT_FOUND",
          titleTranslationKey: "errors.group.notFound.title",
          descriptionTranslationKey: "errors.group.notFound.description",
        } as object,
        {
          status: 404,
        },
      );
    }
    const users = group.users;
    const user = users.find(
      (it) => it.user_id == parseInt(params.uid as string),
    );
    if (!user) {
      return HttpResponse.json(
        {
          status: 404,
          code: "USER_NOT_FOUND",
          titleTranslationKey: "errors.user.notFound.title",
          descriptionTranslationKey: "errors.user.notFound.description",
        } as object,
        {
          status: 404,
        },
      );
    }

    return HttpResponse.json(user);
  }),
  http.patch("/api/groups/:gid/users/:uid", async ({ params, request }) => {
    const body = (await request.json()) as PatchGroupUser;
    const group = groupUserData.find(
      (it) => it.groupId == parseInt(params.gid as string),
    )!;
    const user = group.users.find(
      (it) => it.user_id == parseInt(params.uid as string),
    )!;

    if (body.is_ghost != null) {
      user.is_ghost = body.is_ghost!;
      stompTopics.groupUserUpdated(user);
    }

    return new HttpResponse({}, { status: 204 });
  }),
  http.delete("/api/groups/:gid/users/:uid", ({ params }) => {
    const group = groupUserData.find(
      (it) => it.groupId == parseInt(params.gid as string),
    );
    if (!group) {
      return HttpResponse.json(
        {
          status: 404,
          code: "GROUP_NOT_FOUND",
          titleTranslationKey: "errors.group.notFound.title",
          descriptionTranslationKey: "errors.group.notFound.description",
        } as object,
        {
          status: 404,
        },
      );
    }

    const users = group.users;
    const userIndex = users.findIndex(
      (it) => it.user_id == parseInt(params.uid as string),
    );
    if (userIndex == -1) {
      return HttpResponse.json(
        {
          status: 404,
          code: "USER_NOT_FOUND",
          titleTranslationKey: "errors.user.notFound.title",
          descriptionTranslationKey: "errors.user.notFound.description",
        } as object,
        {
          status: 404,
        },
      );
    }

    const [removed] = users.splice(userIndex, 1);
    stompTopics.groupUserRemoved(removed);

    return HttpResponse.json({}, { status: 204 });
  }),
];

export interface GroupUserCollection {
  groupId: number;
  users: GroupUser[];
}
