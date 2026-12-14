
export const inviteLink = (inviteType: string, id: number, token: string, ) =>
  `${window.location.origin}/invites/${inviteType}/${id}/accept/${token}`;
