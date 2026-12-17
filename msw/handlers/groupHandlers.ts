import { http, HttpResponse } from "msw";
import { Group } from "../../src/js/models/group";
import { groupUserData } from "./groupUserHandler.ts";
import {
  excludeNonMemberTestId,
  NON_MEMBER_TEST_GROUP_ID,
} from "./inviteTestConfig.ts";

export const groupData: Group[] = [
  {
    id: 1,
    name: "Final Space",
    background_preference: undefined,
    icon_preference: undefined,
    user_count: 10,
    enabled_features: [
      "checkins",
      "checkins.presence",
      "checkins.presence_comment",
      "checkins.checkin_stars",
      "checkins.checkin_comment",
      "checkins.obstacle_comment",
    ],
  },
  {
    id: 2,
    name: "Outer Space",
    background_preference: "color_green",
    icon_preference: undefined,
    user_count: 6,
    enabled_features: [
      "checkins",
      "checkins.presence",
      "checkins.presence_comment",
      "checkins.checkin_stars",
      "checkins.checkin_comment",
    ],
  },
  {
    id: 3,
    name: "Inner Space",
    background_preference: "14_2",
    icon_preference: undefined,
    user_count: 8,
    enabled_features: [
      "checkins",
      "checkins.presence",
      "checkins.presence_comment",
    ],
  },
  {
    id: 4,
    name: "Observable Space",
    background_preference: "14_2",
    icon_preference: undefined,
    user_count: 5,
    enabled_features: [
      "checkins",
      "checkins.presence",
      "checkins.presence_comment",
    ],
  },
];

export const groupHandlers = [
  http.get("/api/groups", async ({}) => {
    return HttpResponse.json(
      excludeNonMemberTestId(groupData, NON_MEMBER_TEST_GROUP_ID),
    );
  }),
  http.post("/api/groups", ({}) => {
    const group = groupUserData[0];
    if (group) {
      return HttpResponse.json(group);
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
  http.get("/api/groups/:gid", async ({ params }) => {
    // @ts-ignore
    const group = groupData.find((it) => it.id == params.gid);
    if (group) {
      return HttpResponse.json(group as object);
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
  http.patch("/api/groups/:gid", ({ params }) => {
    // @ts-ignore
    const group = groupData.find((it) => it.id == params.gid);
    if (group) {
      return HttpResponse.json(group as object);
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
  http.delete("/api/groups/:gid", ({ params }) => {
    // @ts-ignore
    const group = groupData.find((it) => it.id == params.gid);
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
