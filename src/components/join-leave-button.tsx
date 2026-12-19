import { joinCommunityAction, leaveCommunityAction } from "@/lib/actions";

/* Tombol Gabung/Keluar: form biasa yang memanggil server action. */
export function JoinLeaveButton({
  communityId,
  joined,
  compact = false,
  inverted = false,
}: {
  communityId: number;
  joined: boolean;
  compact?: boolean;
  inverted?: boolean;
}) {
  const size = compact ? "btn-sm" : "";
  const look = inverted ? "btn-contrast" : joined ? "btn-secondary" : "btn-primary";

  return (
    <form action={joined ? leaveCommunityAction : joinCommunityAction}>
      <input type="hidden" name="community_id" value={communityId} />
      <button type="submit" className={`btn ${look} ${size}`}>
        {joined ? "Keluar" : "Gabung"}
      </button>
    </form>
  );
}
