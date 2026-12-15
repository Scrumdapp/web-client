import { createProcessor, makeApiRequest } from "../apiUtils.ts";
import {
  CreateTribe,
  Tribe,
  PartialTribe,
  TribeCheckpoint,
  TribeCheckpointDates,
  TribeGroup,
  TribeUserMove,
} from "../../../models/tribe.ts";
import { SessionDates } from "../../../models/checkpoint.ts";
import { CreateGroup, Group } from "../../../models/group.ts";

function toSessionDates(it: TribeCheckpointDates): SessionDates {
  return {
    fromDate: it.from_date,
    toDate: it.to_date,
    dates: it.dates.map((date) => ({ date, sessions: [] })),
  };
}

export function getTribes() {
  return createProcessor("getTribes", () => {
    return makeApiRequest<PartialTribe[]>("GET", "/tribes");
  });
}

export function createTribe() {
  return createProcessor("createTribe", (tribe: CreateTribe) => {
    return makeApiRequest<Tribe>("POST", "/tribes", {
      body: tribe,
    });
  });
}

export function getTribe() {
  return createProcessor("getTribe", (tribeId: number) => {
    return makeApiRequest<Tribe>("GET", "/tribes/{id}", {
      params: { "{id}": tribeId.toString() },
    });
  });
}

export function getTribeGroups() {
  return createProcessor("getTribeGroups", (tribeId: number) => {
    return makeApiRequest<TribeGroup[]>("GET", "/tribes/{id}/groups", {
      params: { "{id}": tribeId.toString() },
    });
  });
}

export function getRecentTribeCheckpointDates() {
  return createProcessor(
    "getRecentTribeCheckpointDates",
    (tribeId: number, limit: number) => {
      return makeApiRequest<TribeCheckpointDates>(
        "GET",
        "/tribes/{tribeId}/sessions/dates",
        {
          params: { "{tribeId}": tribeId },
          query: { limit },
        },
      ).then(toSessionDates);
    },
  );
}
export function getTribeCheckpointDatesInMonth() {
  return createProcessor(
    "getTribeCheckpointDatesInMonth",
    (tribeId: number, yearMonth: string) => {
      return makeApiRequest<TribeCheckpointDates>(
        "GET",
        "/tribes/{tribeId}/sessions/dates",
        {
          params: { "{tribeId}": tribeId },
          query: { month: yearMonth },
        },
      ).then(toSessionDates);
    },
  );
}

export function getTribeCheckpoints() {
  return createProcessor(
    "getTribeCheckpoints",
    (tribeId: number, date: string) => {
      return makeApiRequest<TribeCheckpoint[]>(
        "GET",
        "/tribes/{tribeId}/sessions",
        {
          params: { "{tribeId}": tribeId },
          query: { date },
        },
      );
    },
  );
}

export function getTribeCheckpointMonths() {
  return createProcessor("getTribeCheckpointMonths", (tribeId: number) => {
    return makeApiRequest<string[]>(
      "GET",
      "/tribes/{tribeId}/sessions/months",
      {
        params: { "{tribeId}": tribeId },
      },
    );
  });
}
export function createTribeGroup() {
  return createProcessor(
    "createTribeGroup",
    (group: CreateGroup, tribeId: number | undefined) => {
      return makeApiRequest<Group>("POST", "/tribes/{tribeId}/groups", {
        body: group,
        params: { "{tribeId}": tribeId },
      });
    },
  );
}

export function addGroupsToTribe() {
  return createProcessor(
    "addGroupsToTribe",
    (groupIds: number[], tribeId: number) => {
      return makeApiRequest<Group>("POST", "/tribes/{tribeId}/groups/add", {
        body: { group_ids: groupIds },
        params: { "{tribeId}": tribeId },
      });
    },
  );
}

export function removeGroupFromTribe() {
  return createProcessor(
    "removeGroupFromTribe",
    (tribeId: number, groupId: number) => {
      return makeApiRequest<Group>(
        "DELETE",
        "/tribes/{tribeId}/groups/{groupId}",
        {
          params: { "{tribeId}": tribeId, "{groupId}": groupId },
        },
      );
    },
  );
}

export function moveTribeUser() {
  return createProcessor(
    "moveTribeUser",
    (tribeId: number, move: TribeUserMove) => {
      return makeApiRequest<void>("PUT", "/tribes/{tribeId}/users/move", {
        params: { "{tribeId}": tribeId },
        body: move,
      });
    },
  );
}
