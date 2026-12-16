import { http, HttpResponse } from "msw";
import {
  CheckpointNames,
  GroupCheckpoint,
  GroupCheckpointSession,
  GroupCheckpointSessionCreate,
  SessionDates,
  UpdateGroupCheckpoint,
} from "../../src/js/models/checkpoint";
import { groupData } from "./groupHandlers";
import { groupUserData } from "./groupUserHandler";
import {
  parseScrumdappDate,
  toScrumdappDate,
} from "../../src/js/utils/scrumdappDate";
import {
  DAY,
  firstDayOfMonth,
  getWeekEnd,
  getWeekStart,
  getYearMonth,
  lastDayOfMonth,
  parseYearMonth,
} from "../../src/js/utils/timeUtils";
import { stompTopics } from "../stomp/stompTopics";
import { stompBroker } from "./wsHandler";

export const PRESENCE_FIELDS = [
  "ON_TIME",
  "ONLINE",
  "LATE",
  "ABSENT",
  "VERIFIED_LATE",
  "VERIFIED_ABSENT",
  "SICK",
];
const RANDOM_COMMENT = [
  undefined,
  undefined,
  undefined,
  undefined,
  "jrkegbayunhgjlianhbgbahngamjgnahk",
  "Jij hebt geen drink privileges meer",
  "...",
  "Ewa drerrie",
  "Ik heb goed nieuws, we zijn van een 500 error naar een 404 gegaan",
  "Wat?",
  "Ik ben random comments aan het schrijven",
  "Dat zeg jij altijd",
  "Jullie hebben al silence?",
  "Dit is niet hoe je random zooi bedenkt",
  "Dus, hobbies?",
  "Ik ben Hendrik, ik ben een meter, nu ben ik leeg, maar vol smaak ik beter. Maar wat moet je nou, als je leeg bent? Dan kun je niet zuipen, als een echte Student. MVO",
  "Lorem Ipsum",
];

const RANDOM_IMPEDIMENT = [
  undefined,
  undefined,
  undefined,
  undefined,
  "Chat gpt wou niet meewerken",
  "Moest effe mijn hond uitlaten, daardoor werk niet klaar",
  "shit is vervelend aan het doen",
  "Het maken van een dockerfile bleek toch moeilijker zijn dan verwacht",
  "Ik werd enorm afgeleid door al het geluid in het lokaal",
  "Ik kwam er echt niet uit waarom mijn div niet wou centreren",
  "Het verwijderen van de franse languagepack van mijn laptop had toch een paar onverwachte gevolgen",
  "Mijn pc is gebluescreened",
];

export const RANDOM_CHECKPOINTNAMES = [
  "Check-in",
  "Check-out",
  "Check-up",
  "Ochtend",
  "Middag",
  "Avond",
  "Nacht",
];

interface GenSessions {
  gId: number;
  dateCount: number;
  sessionPerDay: number;
}

interface GenCheckpoints {
  sessions: GroupCheckpointSession;
  checkpoints: GroupCheckpoint[];
}

const groupCheckpoints: GenCheckpoints[] = generateCheckpoints(
  {
    gId: 1,
    dateCount: 64,
    sessionPerDay: 3,
  },
  {
    gId: 2,
    dateCount: 10,
    sessionPerDay: 2,
  },
  {
    gId: 3,
    dateCount: 10,
    sessionPerDay: 5,
  },
);

function generateCheckpoints(...data: GenSessions[]): GenCheckpoints[] {
  const sessions: GenCheckpoints[] = [];

  for (const session of data) {
    const group = groupData.find((it) => it.id == session.gId);
    if (typeof group === "undefined") {
      continue;
    }

    const groupUsers = groupUserData.find((it) => it.groupId == session.gId);
    if (!groupUsers) {
      continue;
    }
    const users = groupUsers.users;

    const now = Date.now();
    for (let i = 0; i < session.dateCount; i++) {
      const day = new Date(now - i * DAY);
      for (let j = 0; j < session.sessionPerDay; j++) {
        const randomUser = Math.floor(Math.random() * users.length);
        const session = generateSession(
          Math.floor(Math.random() * 6900),
          group!.id,
          users[randomUser].user_id,
          day,
        );

        const checkpoints: GroupCheckpoint[] = [];
        for (const u of users) {
          checkpoints.push(generateCheckpoint(session.id, u.user_id));
        }

        sessions.push({
          sessions: session,
          checkpoints: checkpoints,
        });
      }
    }
  }
  return sessions;
}

function generateSession(
  id: number,
  gId: number,
  oId: number,
  date: Date,
  time?: Date,
  name?: string,
  duration?: number,
): GroupCheckpointSession {
  return {
    id: id,
    groupId: gId,
    ownerId: oId,
    name: name != null ? name : "Checkpoint",
    startTime: time != null ? time.toISOString() : generateRandomTime(date),
    duration: duration ?? 15,
  };
}

function generateCheckpoint(sId: number, uId: number): GroupCheckpoint {
  return {
    groupUser: uId,
    sessionId: sId,
    id: Math.floor(Math.random() * 696969696969),

    presence:
      Math.random() > 0.7
        ? PRESENCE_FIELDS[0]
        : PRESENCE_FIELDS[Math.floor(Math.random() * PRESENCE_FIELDS.length)],
    impediment:
      Math.random() > 0.6
        ? undefined
        : RANDOM_IMPEDIMENT[
            Math.floor(Math.random() * RANDOM_IMPEDIMENT.length)
          ],
    stars: Math.random() > 0.7 ? undefined : Math.floor(Math.random() * 11),
    comment:
      Math.random() > 0.8
        ? undefined
        : RANDOM_COMMENT[Math.floor(Math.random() * RANDOM_COMMENT.length)],
  };
}

function generateRandomTime(now: Date): string {
  now.setHours((9 + Math.random() * (17 - 9)) | 9);
  now.setMinutes(Math.random() * 60);

  return now.toISOString();
}

function generateEmptyCheckpoint(
  sessionId: number,
  userId: number,
): GroupCheckpoint {
  return {
    groupUser: userId,
    sessionId: sessionId,
    id: Math.floor(Math.random() * 696969696969),
    presence: undefined,
    impediment: undefined,
    stars: undefined,
    comment: undefined,
  };
}

function findSession(
  gid: number,
  sessionId: number,
): GenCheckpoints | undefined {
  return groupCheckpoints.find(
    (it) => it.sessions.groupId == gid && it.sessions.id == sessionId,
  );
}

function applyCheckpointPatch(
  checkpoint: GroupCheckpoint,
  patch: UpdateGroupCheckpoint,
): GroupCheckpoint {
  if (patch.presence != null) checkpoint.presence = patch.presence;
  if (patch.impediment != null) checkpoint.impediment = patch.impediment.trim();
  if (patch.stars != null) checkpoint.stars = patch.stars;
  if (patch.comment != null) checkpoint.comment = patch.comment.trim();

  return checkpoint;
}

function patchSessionCheckpoints(
  gid: number,
  sessionId: number,
  patches: UpdateGroupCheckpoint[],
): GroupCheckpoint[] | null {
  const session = findSession(gid, sessionId);
  if (!session) return null;

  const updated: GroupCheckpoint[] = [];

  for (const patch of patches) {
    let checkpoint = session.checkpoints.find(
      (it) => it.groupUser == patch.userId,
    );

    if (!checkpoint) {
      checkpoint = generateEmptyCheckpoint(sessionId, patch.userId);
      session.checkpoints.push(checkpoint);
    }

    updated.push(applyCheckpointPatch(checkpoint, patch));
  }

  return updated;
}

// --- Random realtime updates -------------------------------------------------
// Simulates other users editing checkpoints: every RANDOM_UPDATE_INTERVAL ms a
// random checkpoint in an open session of a subscribed group gets one field
// changed and a checkpoint.updated event is published. Sessions the client
// recently fetched are preferred, so the changes show up in the table that is
// on screen. Off unless VITE_MSW_RANDOM_CHECKPOINTS is "TRUE".

const RANDOM_CHECKPOINTS_ENABLED =
  import.meta.env.VITE_MSW_RANDOM_CHECKPOINTS === "TRUE";
const RANDOM_UPDATE_INTERVAL = 3_000;
const MAX_VIEWED_SESSIONS = 10;

/** Most recently fetched sessions, newest last */
const viewedSessions: { gid: number; sid: number }[] = [];

function markSessionViewed(gid: number, sid: number) {
  const idx = viewedSessions.findIndex((it) => it.gid == gid && it.sid == sid);
  if (idx !== -1) viewedSessions.splice(idx, 1);
  viewedSessions.push({ gid, sid });
  if (viewedSessions.length > MAX_VIEWED_SESSIONS) viewedSessions.shift();
}

function randomItem<T>(items: T[]): T | undefined {
  return items[Math.floor(Math.random() * items.length)];
}

function randomizeCheckpoint(checkpoint: GroupCheckpoint) {
  switch (Math.floor(Math.random() * 4)) {
    case 0:
      checkpoint.presence = randomItem(PRESENCE_FIELDS);
      break;
    case 1:
      checkpoint.stars = Math.floor(Math.random() * 11);
      break;
    case 2:
      checkpoint.comment = randomItem(RANDOM_COMMENT) ?? null;
      break;
    case 3:
      checkpoint.impediment = randomItem(RANDOM_IMPEDIMENT) ?? null;
      break;
  }
}

function subscribedGroupIds(): number[] {
  return stompBroker
    .activeDestinations()
    .map((it) => it.match(/^\/groups\/(\d+)\/checkpoint\.updated$/)?.[1])
    .filter((it): it is string => it !== undefined)
    .map(Number);
}

/** Same rule as the client: a session closes `duration` minutes after it starts */
function isSessionOpen(session: GroupCheckpointSession): boolean {
  const closesAt =
    new Date(session.startTime).getTime() + session.duration * 60_000;
  return Date.now() < closesAt;
}

function randomizeOpenCheckpoint() {
  const gid = randomItem(subscribedGroupIds());
  if (gid === undefined) return;

  // Closed sessions can no longer be edited, so only touch open ones
  const openSessions = groupCheckpoints.filter(
    (it) => it.sessions.groupId == gid && isSessionOpen(it.sessions),
  );
  if (openSessions.length === 0) return;

  const viewed = openSessions.filter((it) =>
    viewedSessions.some((v) => v.gid == gid && v.sid == it.sessions.id),
  );
  const session = randomItem(viewed) ?? randomItem(openSessions);

  const checkpoint = randomItem(session?.checkpoints ?? []);
  if (!checkpoint) return;

  randomizeCheckpoint(checkpoint);
  stompTopics.checkpointUpdated(gid, checkpoint);
}

if (RANDOM_CHECKPOINTS_ENABLED) {
  setInterval(randomizeOpenCheckpoint, RANDOM_UPDATE_INTERVAL);
}

/** Creates a session starting now with empty checkpoints and announces it */
function createSession(
  gid: number,
  ownerId: number,
  name: string,
  duration?: number,
): GroupCheckpointSession {
  const newSession = generateSession(
    Math.floor(Math.random() * 6969699),
    gid,
    ownerId,
    new Date(),
    new Date(),
    name,
    duration,
  );

  const groupUsers = groupUserData.find((it) => it.groupId == gid)?.users ?? [];

  groupCheckpoints.push({
    sessions: newSession,
    checkpoints: groupUsers
      .filter((it) => !it.is_ghost)
      .map((it) => generateEmptyCheckpoint(newSession.id, it.user_id)),
  });
  stompTopics.checkpointSessionCreated(newSession);

  return newSession;
}

// --- Random session creation -------------------------------------------------
// Simulates other users starting checkpoint sessions in a group the client is
// subscribed to: always once FIRST_RANDOM_SESSION_DELAY ms after the page
// opens, then every RANDOM_SESSION_INTERVAL ms with RANDOM_SESSION_CHANCE
// probability. Off unless VITE_MSW_RANDOM_SESSIONS is "TRUE".

const RANDOM_SESSIONS_ENABLED =
  import.meta.env.VITE_MSW_RANDOM_SESSIONS === "TRUE";
const RANDOM_SESSION_INTERVAL = 15_000;
const RANDOM_SESSION_CHANCE = 0.5;
const FIRST_RANDOM_SESSION_DELAY = 5_000;

function sessionSubscribedGroupIds(): number[] {
  return stompBroker
    .activeDestinations()
    .map((it) => it.match(/^\/groups\/(\d+)\/session\.created$/)?.[1])
    .filter((it): it is string => it !== undefined)
    .map(Number);
}

function createRandomSession() {
  const gid = randomItem(sessionSubscribedGroupIds());
  if (gid === undefined) return;

  const users = (
    groupUserData.find((it) => it.groupId == gid)?.users ?? []
  ).filter((it) => !it.is_ghost);
  const owner = randomItem(users);
  if (!owner) return;

  const name = randomItem(getNames(gid).checkpointNames) ?? "Checkpoint";
  createSession(gid, owner.user_id, name, randomItem([5, 10, 15, 30]));
}

if (RANDOM_SESSIONS_ENABLED) {
  // Always create one session shortly after the page opens
  setTimeout(createRandomSession, FIRST_RANDOM_SESSION_DELAY);

  setInterval(() => {
    if (Math.random() > RANDOM_SESSION_CHANCE) return;
    createRandomSession();
  }, RANDOM_SESSION_INTERVAL);
}

export const groupCheckpointHandlers = [
  http.get("/api/groups/:gid/sessions", ({ params, request }) => {
    const url = new URL(request.url);

    const from = parseScrumdappDate(
      (url.searchParams.get("start_date") as string | null) ?? "1970-01-01",
    ).getTime();
    const to = parseScrumdappDate(
      (url.searchParams.get("end_date") as string | null) ?? "1970-01-01",
    ).getTime();
    const date = parseScrumdappDate(
      (url.searchParams.get("date") as string | null) ?? "1970-01-01",
    ).getTime();
    const defaultDate = parseScrumdappDate("1970-01-01").getTime();

    const sessions = groupCheckpoints.map((it) => it.sessions);

    const filteredSession = sessions.filter((it) => {
      if (it.groupId !== parseInt(params.gid as string)) return false;

      const startDayTime = parseScrumdappDate(
        toScrumdappDate(new Date(it.startTime)),
      ).getTime();

      if (from != defaultDate && startDayTime < from) return false;
      if (to != defaultDate && startDayTime > to) return false;
      if (date != defaultDate && startDayTime != date) return false;

      return true;
    });

    return HttpResponse.json(filteredSession);
  }),

  http.post("/api/groups/:gid/sessions", async ({ params, request }) => {
    const gid = parseInt(params.gid as string);
    const body = (await request.json()) as GroupCheckpointSessionCreate;

    const newSession = createSession(gid, 1, body.name, body.duration);
    return HttpResponse.json(newSession, { status: 201 });
  }),
  http.get("/api/groups/:gid/sessions/months", ({ params }) => {
    const sessions = groupCheckpoints.filter(
      (it) => it.sessions.groupId == parseInt(params.gid as string),
    );

    const uniqueMonths = new Set<string>(
      sessions.map((it) => getYearMonth(new Date(it.sessions.startTime))),
    );
    const dates = Array.from(uniqueMonths).sort().reverse();

    return HttpResponse.json<string[]>(dates);
  }),
  http.get("/api/groups/:gid/sessions/dates", ({ params, request }) => {
    const sessions = groupCheckpoints.filter(
      (it) => it.sessions.groupId == parseInt(params.gid as string),
    );
    const url = new URL(request.url);

    const uniqueDates = new Set<string>(
      sessions.map((it) => toScrumdappDate(new Date(it.sessions.startTime))),
    );
    let dates = Array.from(uniqueDates).sort().reverse();

    if (url.searchParams.has("month")) {
      const month = parseYearMonth(url.searchParams.get("month")!);
      const firstDay = getWeekStart(firstDayOfMonth(month)).getTime();
      const lastDay = getWeekEnd(lastDayOfMonth(month)).getTime();

      dates = dates.filter((it) => {
        const d = parseScrumdappDate(it).getTime();
        return d >= firstDay && d <= lastDay;
      });
    } else {
      const limit = parseInt(url.searchParams.get("limit") ?? "10");
      dates = dates.slice(0, limit);
    }

    return HttpResponse.json<SessionDates>({
      fromDate:
        dates.length == 0
          ? toScrumdappDate(new Date())
          : dates[dates.length - 1],
      toDate: dates.length == 0 ? toScrumdappDate(new Date()) : dates[0],
      dates: dates.map((it) => ({
        date: it,
        sessions: groupCheckpoints
          .filter(
            (cp) => toScrumdappDate(new Date(cp.sessions.startTime)) == it,
          )
          .map((cp) => cp.sessions.id),
      })),
    });
  }),
  http.get("/api/groups/:gid/sessions/:sid", ({ params }) => {
    const sessions = groupCheckpoints
      .map((it) => it.sessions)
      .filter(
        (it) =>
          it.groupId == parseInt(params.gid as string) &&
          it.id == parseInt(params.sid as string),
      );
    return HttpResponse.json(sessions);
  }),
  http.get("/api/groups/:gid/checkpoints", ({ params, request }) => {
    const url = new URL(request.url);
    const sessionParam = url.searchParams.get("session");
    const userParam = url.searchParams.get("user");

    const sId = sessionParam ? parseInt(sessionParam) : null;
    const uId = userParam ? parseInt(userParam) : null;

    let sessionIds: number[] = [];

    if (sId !== null && !isNaN(sId)) {
      sessionIds.push(sId);
      markSessionViewed(parseInt(params.gid as string), sId);
    } else {
      sessionIds = groupCheckpoints
        .flatMap((it) => it.sessions)
        .filter((it) => it.groupId == parseInt(params.gid as string))
        .map((it) => it.id);
    }

    const checkpoints = groupCheckpoints.flatMap((it) => it.checkpoints);

    const filtered = checkpoints.filter((it) => {
      if (!sessionIds.includes(it.sessionId)) return false;
      if (uId !== null && !isNaN(uId) && it.groupUser !== uId) return false;
      return true;
    });

    return HttpResponse.json(filtered);
  }),
  http.get("/api/groups/:gid/checkpoints/:cid", ({ params }) => {
    const session = groupCheckpoints
      .map((it) => it.sessions)
      .filter(
        (it) =>
          it.groupId == parseInt(params.gid as string) &&
          it.id == parseInt(params.cid as string),
      )[0];
    const checkpoints = groupCheckpoints
      .map((it) => it.checkpoints)
      .flat()
      .filter((it) => it.sessionId == session.id);
    markSessionViewed(session.groupId, session.id);

    return HttpResponse.json(checkpoints);
  }),
  http.patch(
    "/api/groups/:gid/checkpoints/:cid",
    async ({ params, request }) => {
      const gid = parseInt(params.gid as string);
      const sessionId = parseInt(params.cid as string);
      const body = (await request.json()) as
        UpdateGroupCheckpoint | UpdateGroupCheckpoint[];

      const patches = Array.isArray(body) ? body : [body];
      const updated = patchSessionCheckpoints(gid, sessionId, patches);

      if (!updated) {
        return HttpResponse.json(
          {
            status: 404,
            code: "CHECKPOINT_NOT_FOUND",
            titleTranslationKey: "errors.checkpoint.notFound.title",
            descriptionTranslationKey: "errors.checkpoint.notFound.description",
          } as object,
          { status: 404 },
        );
      }

      updated.forEach((it) => stompTopics.checkpointUpdated(gid, it));
      return HttpResponse.json(updated);
    },
  ),
  http.patch("/api/groups/:gid/checkpoints", async ({ params, request }) => {
    const gid = parseInt(params.gid as string);
    const body = (await request.json()) as UpdateGroupCheckpoint;

    const updated = patchSessionCheckpoints(gid, body.sessionId, [body]);

    if (!updated) {
      return HttpResponse.json(
        {
          status: 404,
          code: "CHECKPOINT_NOT_FOUND",
          titleTranslationKey: "errors.checkpoint.notFound.title",
          descriptionTranslationKey: "errors.checkpoint.notFound.description",
        } as object,
        { status: 404 },
      );
    }

    stompTopics.checkpointUpdated(gid, updated[0]);
    return HttpResponse.json(updated[0]);
  }),
];

const namesByGroup = new Map<number, string[]>();

function getNames(gid: number): CheckpointNames {
  if (!namesByGroup.has(gid)) {
    namesByGroup.set(gid, [...RANDOM_CHECKPOINTNAMES]);
  }
  return { checkpointNames: namesByGroup.get(gid)! };
}

export const checkpointNamesHandlers = [
  http.get("/api/groups/:gid/checkpoints/names", ({ params }) => {
    const gid = Number(params.gid);
    return HttpResponse.json(getNames(gid));
  }),

  http.put(
    "/api/groups/:gid/checkpoints/names",
    async ({ params, request }) => {
      const gid = Number(params.gid);
      const body = ((await request.json()) as CheckpointNames).checkpointNames;

      if (!Array.isArray(body) || body.length > 10) {
        return HttpResponse.json(
          {
            status: 400,
            code: "INVALID_NAMES",
            titleTranslationKey: "errors.checkpoint.invalidNames.title",
            descriptionTranslationKey:
              "errors.checkpoint.invalidNames.description",
          } as object,
          { status: 400 },
        );
      }

      namesByGroup.set(gid, body);
      return HttpResponse.json(body);
    },
  ),
];
