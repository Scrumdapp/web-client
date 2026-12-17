/**
 * Mock-only helpers for testing the invite acceptance flow as a user who is
 * not yet a member of the group/tribe being invited to.
 */
export const NON_MEMBER_TEST_GROUP_ID = 4;
export const NON_MEMBER_TEST_TRIBE_ID = 4;

function isInviteRoute() {
  return (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/invites/")
  );
}

export function excludeNonMemberTestId<T extends { id: number }>(
  items: T[],
  excludedId: number,
) {
  return isInviteRoute() ? items.filter((it) => it.id !== excludedId) : items;
}
