import {
  createProcessor,
  makeApiRequest,
  invalidateCache,
} from "../apiUtils.ts";
import {
  GroupInviteResponse,
  TribeCoachInviteResponse,
} from "../../../models/invites.tsx";

export function createGroupInvite() {
  return createProcessor(
    "createInvite",
    (groupId: number, expiresAt: Date, password: string) => {
      return makeApiRequest<GroupInviteResponse>(
        "POST",
        "/invites/groups/{groupId}",
        {
          params: { "{groupId}": groupId },
          body: {
            password,
            expiresAt,
          },
        },
      );
    },
  );
}

export function getGroupInvites() {
  return createProcessor("getGroupInvites", (groupId: number) => {
    return makeApiRequest<GroupInviteResponse[]>(
      "GET",
      "/invites/groups/{groupId}",
      {
        params: { "{groupId}": groupId },
      },
    );
  });
}

export function deleteGroupInvite() {
  return createProcessor(
    "deleteInvite",
    (inviteId: number, groupId: number) => {
      return makeApiRequest("DELETE", "/invites/groups/{groupId}", {
        params: { "{groupId}": groupId },
        query: { inviteId: inviteId },
      });
    },
  );
}

export function getGroupInvite() {
  return createProcessor("getGroupInvite", (groupId: number, token: string) => {
    return makeApiRequest<GroupInviteResponse>(
      "GET",
      "/invites/groups/{groupId}/accept/{token}",
      {
        params: { "{token}": token, "{groupId}": groupId },
      },
    );
  });
}

export function acceptGroupInvite() {
  return createProcessor(
    "acceptInvite",
    (groupId: number, token: string, password: string) => {
      return makeApiRequest("POST", "/invites/groups/{groupId}/accept", {
        params: { "{groupId}": groupId },
        body: { token, password },
      }).then((result) => {
        invalidateCache("/groups");
        return result;
      });
    },
  );
}

export function getTribeCoachInvites() {
  return createProcessor("getTribeCoachInvites", (tribeId: number) => {
    return makeApiRequest<TribeCoachInviteResponse[]>(
      "GET",
      "/invites/tribes/{tribeId}",
      {
        params: { "{tribeId}": tribeId },
      },
    );
  });
}

export function createTribeCoachInvite() {
  return createProcessor(
    "createTribeCoachInvite",
    (tribeId: number, expiresAt: Date, password: string) => {
      return makeApiRequest<TribeCoachInviteResponse>(
        "POST",
        "/invites/tribes/{tribeId}",
        {
          params: { "{tribeId}": tribeId },
          body: { expiresAt, password },
        },
      );
    },
  );
}

export function deleteTribeCoachInvite() {
  return createProcessor(
    "deleteTribeCoachInvite",
    (tribeId: number, inviteId: number) => {
      return makeApiRequest("DELETE", "/invites/tribes/{tribeId}", {
        params: { "{tribeId}": tribeId },
        query: { inviteId: inviteId },
      });
    },
  );
}

export function getTribeCoachInvite() {
  return createProcessor(
    "getTribeCoachInvite",
    (tribeId: number, token: string) => {
      return makeApiRequest<TribeCoachInviteResponse>(
        "GET",
        "/invites/tribes/{tribeId}/accept/{token}",
        {
          params: { "{tribeId}": tribeId, "{token}": token },
        },
      );
    },
  );
}

export function acceptTribeCoachInvite() {
  return createProcessor(
    "acceptTribeCoachInvite",
    (tribeId: number, token: string, password: string) => {
      return makeApiRequest("POST", "/invites/tribes/{tribeId}/accept", {
        params: { "{tribeId}": tribeId },
        body: { token, password },
      });
    },
  );
}
