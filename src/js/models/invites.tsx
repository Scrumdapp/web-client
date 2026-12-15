export interface GroupInviteResponse extends InviteResponse {
  group_id: number;
}

export interface TribeCoachInviteResponse extends InviteResponse {
  tribe_id: number;
}

export interface InviteResponse {
  id: number;
  token: string;
  expires_at: string;
  is_active: boolean;
}
