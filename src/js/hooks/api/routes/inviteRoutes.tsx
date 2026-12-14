import {
  createProcessor,
  makeApiRequest,
  invalidateCache,
} from "../apiUtils.ts";
import {GroupInviteResponse, TribeInviteResponse} from "../../../models/invites.tsx";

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

export function getTribeInvites() {
  return createProcessor("getTribeInvites", (tribeId: number) => {
    return makeApiRequest<TribeInviteResponse[]>("GET", "/invites/tribes/{tribeId}", {
      params: { "{tribeId}": tribeId },
    });
  });
}

export function createTribeInvite() {
  return createProcessor(
    "createTribeInvite",
    (tribeId: number, expiresAt: Date, password: string) => {
      return makeApiRequest<TribeInviteResponse>(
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

export function deleteTribeInvite() {
  return createProcessor(
    "deleteTribeInvite",
    (tribeId: number, inviteId: number) => {
      return makeApiRequest("DELETE", "/invites/tribes/{tribeId}", {
        params: { "{tribeId}": tribeId },
        query: { inviteId: inviteId },
      });
    },
  );
}

export function getTribeInvite() {
  return createProcessor("getTribeInvite", (tribeId: number, token: string) => {
    return makeApiRequest<TribeInviteResponse>("GET", "/invites/tribes/{tribeId}/accept/{token}", {
      params: { "{tribeId}": tribeId, "{token}": token },
    });
  });
}

export function acceptTribeInvite() {
  return createProcessor(
    "acceptTribeInvite",
    (tribeId: number, token: string, password: string) => {
      return makeApiRequest("POST", "/invites/tribes/{tribeId}/accept", {
        params: { "{tribeId}": tribeId },
        body: { token, password },
      });
    },
  );
}
