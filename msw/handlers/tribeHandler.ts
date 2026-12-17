import { http, HttpResponse } from "msw";
import { Tribe, TribeGroup, TribeUserMove } from "../../src/js/models/tribe";
import { groupData } from "./groupHandlers";
import { groupUserData } from "./groupUserHandler";
import {
  excludeNonMemberTestId,
  NON_MEMBER_TEST_TRIBE_ID,
} from "./inviteTestConfig.ts";

export const tribeData: Tribe[] = [
  {
    id: 1,
    name: "Tribe Vince & Merijn",
    background_preference: "7_2",
    group_count: 4,
    user_count: 32,
    is_active: true,
    groups: groupData,
    owner_id: 102,
  },
  {
    id: 2,
    name: "Tribe Hidde & Yara",
    background_preference: "color_red",
    group_count: 2,
    user_count: 8,
    is_active: true,
    groups: groupData.slice(0, 2),
    owner_id: 102,
  },
  {
    id: 3,
    name: "Tribe Ole",
    background_preference: "22",
    group_count: 3,
    user_count: 17,
    is_active: true,
    groups: groupData.slice(0, 3),
    owner_id: 102,
  },
  {
    id: 4,
    name: "Tribe Roelof",
    background_preference: "22",
    group_count: 1,
    user_count: 6,
    is_active: false,
    groups: groupData.slice(0, 1),
    owner_id: 102,
  },
];

export const tribeHandlers = [
  http.get("/api/tribes", async ({}) => {
    return HttpResponse.json(
      excludeNonMemberTestId(tribeData, NON_MEMBER_TEST_TRIBE_ID),
    );
  }),
  http.post("/api/tribes", ({}) => {
    const tribe = tribeData[0];
    if (tribe) {
      return HttpResponse.json(tribe);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "TRIBE_NOT_FOUND",
        titleTranslationKey: "errors.tribe.notFound.title",
        descriptionTranslationKey: "errors.tribe.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),
  http.get("/api/tribes/:tid", async ({ params }) => {
    // @ts-ignore
    const tribe = tribeData.find((it) => it.id == params.tid);
    if (tribe) {
      return HttpResponse.json(tribe);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "TRIBE_NOT_FOUND",
        titleTranslationKey: "errors.tribe.notFound.title",
        descriptionTranslationKey: "errors.tribe.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),
  http.get("/api/tribes/:tid/groups", ({ params }) => {
    const tribe = tribeData.find(
      (t) => t.id === parseInt(params.tid as string),
    );
    if (!tribe)
      return HttpResponse.json(
        {
          status: 404,
          code: "TRIBE_NOT_FOUND",
          titleTranslationKey: "errors.tribe.notFound.title",
          descriptionTranslationKey: "errors.tribe.notFound.description",
        } as object,
        {
          status: 404,
        },
      );

    return HttpResponse.json<TribeGroup[]>(
      tribe.groups.map((group) => ({
        id: group.id,
        name: group.name,
        users: (
          groupUserData.find((it) => it.groupId === group.id)?.users ?? []
        ).map(({ user_id, first_name, last_name }) => ({
          user_id,
          first_name,
          last_name,
        })),
      })),
    );
  }),
  http.put("/api/tribes/:tid/users/move", async ({ params, request }) => {
    const tribe = tribeData.find(
      (t) => t.id === parseInt(params.tid as string),
    );
    if (!tribe)
      return HttpResponse.json(
        {
          status: 404,
          code: "TRIBE_NOT_FOUND",
          titleTranslationKey: "errors.tribe.notFound.title",
          descriptionTranslationKey: "errors.tribe.notFound.description",
        } as object,
        {
          status: 404,
        },
      );

    const { user_id, current_group, target_group } =
      (await request.json()) as TribeUserMove;

    const from = groupUserData.find((it) => it.groupId === current_group);
    const to = groupUserData.find((it) => it.groupId === target_group);
    const user = from?.users.find((it) => it.user_id === user_id);
    if (!from || !to || !user) return new HttpResponse(null, { status: 404 });

    from.users = from.users.filter((it) => it.user_id !== user_id);
    to.users = [...to.users, { ...user, group_id: target_group }];

    return new HttpResponse(null, { status: 204 });
  }),
  http.patch("/api/tribes/:tid", ({ params }) => {
    // @ts-ignore
    const tribe = tribeData.find((it) => it.id == params.tid);
    if (tribe) {
      return HttpResponse.json(tribe);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "TRIBE_NOT_FOUND",
        titleTranslationKey: "errors.tribe.notFound.title",
        descriptionTranslationKey: "errors.tribe.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),

  http.post("/api/tribes/:tid/groups", ({ params }) => {
    const tribe = tribeData.find(
      (t) => t.id === parseInt(params.tid as string),
    );
    if (!tribe)
      return HttpResponse.json(
        {
          status: 404,
          code: "TRIBE_NOT_FOUND",
          titleTranslationKey: "errors.tribe.notFound.title",
          descriptionTranslationKey: "errors.tribe.notFound.description",
        } as object,
        {
          status: 404,
        },
      );

    const group = groupUserData[0];
    if (group) {
      return HttpResponse.json(group);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "TRIBE_NOT_FOUND",
        titleTranslationKey: "errors.tribe.notFound.title",
        descriptionTranslationKey: "errors.tribe.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),
  http.post("/api/tribes/:tid/groups/add", ({ params }) => {
    const tribe = tribeData.find(
      (t) => t.id === parseInt(params.tid as string),
    );
    if (!tribe)
      return HttpResponse.json(
        {
          status: 404,
          code: "TRIBE_NOT_FOUND",
          titleTranslationKey: "errors.tribe.notFound.title",
          descriptionTranslationKey: "errors.tribe.notFound.description",
        } as object,
        {
          status: 404,
        },
      );

    const groups = groupUserData;
    if (groups) {
      return HttpResponse.json(groups);
    }
    return HttpResponse.json(
      {
        status: 404,
        code: "TRIBE_NOT_FOUND",
        titleTranslationKey: "errors.tribe.notFound.title",
        descriptionTranslationKey: "errors.tribe.notFound.description",
      } as object,
      {
        status: 404,
      },
    );
  }),

  http.delete("/api/tribes/:tid/groups/:gid", ({ params }) => {
    const tribe = tribeData.find(
      (t) => t.id === parseInt(params.tid as string),
    );
    if (!tribe)
      return HttpResponse.json(
        {
          status: 404,
          code: "TRIBE_NOT_FOUND",
          titleTranslationKey: "errors.tribe.notFound.title",
          descriptionTranslationKey: "errors.tribe.notFound.description",
        } as object,
        {
          status: 404,
        },
      );

    const group = tribe.groups.find(
      (it) => it.id == parseInt(params.gid as string),
    );
    if (group) {
      return HttpResponse.json({ success: true });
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
];
