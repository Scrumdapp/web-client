import { http, HttpResponse } from "msw";
import { GroupInviteResponse } from "../../src/js/models/invites.tsx";
import { groupData } from "./groupHandlers";
import { Group } from "../../src/js/models/group";
import {
  parseScrumdappDate,
  toScrumdappDate,
} from "../../src/js/utils/scrumdappDate";

export type InviteResponseDB = GroupInviteResponse & {
  password: string;
};

export const inviteData: { [groupId: number]: InviteResponseDB[] } = {};
export const inviteDataById: InviteResponseDB[] = [];

createInviteData(
  groupData.find((it) => it.id === 4)!,
  2,
);

for (const group of groupData) {
  createInviteData(group);
}

function createInviteData(group: Group, count = -1) {
  const invites: InviteResponseDB[] = [];
  const now = parseScrumdappDate(toScrumdappDate(new Date()));
  const DAY = 24 * 60 * 60 * 1000;
  if (count == -1) {
    count = 5; //Math.floor(Math.random() * 5);
  }

  for (let i = count; i-- > 0;) {
    const expires = parseScrumdappDate(
      toScrumdappDate(new Date(Date.now() + Math.random() * 7 * DAY - 2 * DAY)),
    );

    const expired = now >= expires;

    const invite = {
      id: 0,
      group_id: group.id,
      token: generateInsecureTestToken(),
      expires_at: toScrumdappDate(expires),
      password: "123",
      is_active: !expired,
    };
    const id = inviteDataById.push(invite);
    invite.id = id;
    invites.push(invite);
  }

  inviteData[group.id] = invites;
}

function generateInsecureTestToken() {
  let s = "TEST-";
  for (let i = 24; i-- > 0;) {
    s += "abcABC1230"[Math.floor(Math.random() * 10)];
  }
  return s;
}

export const inviteHandlers = [
  http.post("/api/invites/groups/:groupId", async ({ request, params }) => {
    const json = (await request.json()!) as object;
    const group = groupData.find(
      (it) => it.id == parseInt(params["groupId"] as string),
    )!;

    const expires = "expiresAt" in json ? (json.expiresAt as string) : "";
    const password = "password" in json ? (json.password as string) : "";
    const invite: InviteResponseDB = {
      id: 0,
      group_id: group.id,
      token: generateInsecureTestToken(),
      expires_at: expires,
      password: password,
      is_active: true,
    };

    const id = inviteDataById.push(invite);
    invite.id = id;
    inviteData[group.id].push(invite);

    return HttpResponse.json(invite);
  }),
  http.get("/api/invites/groups/:groupId", ({ params }) => {
    const group = groupData.find(
      (it) => it.id == parseInt(params["groupId"] as string),
    )!;
    return HttpResponse.json(inviteData[group.id]);
  }),
  http.get("/api/invites/groups/:groupId/accept/:token", ({ params }) => {
    // Update this to work with a token
    return HttpResponse.json(
      inviteDataById[parseInt(params["groupId"] as string)],
    );
  }),
  http.post("/api/invites/groups/:groupId/accept", ({ params }) => {
    const id = parseInt(params["groupId"] as string);
    if (id == 4) {
      return HttpResponse.json(
        {
          status: 400,
          code: "INVITE_PASSWORD_INCORRECT",
          titleTranslationKey: "errors.invite.passwordIncorrect.title",
          descriptionTranslationKey:
            "errors.invite.passwordIncorrect.description",
        },
        { status: 400 },
      );
    }

    return new HttpResponse(undefined, { status: 204 });
  }),
  http.delete("/api/invites/groups/:groupId", ({}) => {
    return new HttpResponse();
  }),
];
