import { respondFriendAction, sendFriendRequestAction } from "@/lib/actions";
import type { FriendStatus } from "@/lib/types";
import { Icon } from "./icons";

/* Dua tombol Terima / Tolak untuk permintaan masuk. */
export function RespondForms({ requesterId, compact = false }: { requesterId: number; compact?: boolean }) {
  const size = compact ? "btn-sm" : "";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <form action={respondFriendAction}>
        <input type="hidden" name="requester_id" value={requesterId} />
        <input type="hidden" name="decision" value="accepted" />
        <button type="submit" className={`btn btn-primary ${size}`}>
          Terima
        </button>
      </form>
      <form action={respondFriendAction}>
        <input type="hidden" name="requester_id" value={requesterId} />
        <input type="hidden" name="decision" value="declined" />
        <button type="submit" className={`btn btn-secondary ${size}`}>
          Tolak
        </button>
      </form>
    </div>
  );
}

export function AddFriendForm({
  targetId,
  compact = false,
  label,
}: {
  targetId: number;
  compact?: boolean;
  label?: string;
}) {
  return (
    <form action={sendFriendRequestAction}>
      <input type="hidden" name="target_id" value={targetId} />
      <button type="submit" className={`btn btn-secondary ${compact ? "btn-sm" : ""}`}>
        {label ?? "Tambah teman"}
      </button>
    </form>
  );
}

/* Tombol pertemanan di halaman profil: 5 kondisi sesuai status relasi dua arah. */
export function ProfileFriendAction({
  targetId,
  outStatus,
  inStatus,
}: {
  targetId: number;
  outStatus: FriendStatus | null;
  inStatus: FriendStatus | null;
}) {
  if (outStatus === "accepted" || inStatus === "accepted") {
    return (
      <button type="button" disabled className="btn btn-secondary">
        <Icon name="check" size={16} />
        Sudah berteman
      </button>
    );
  }
  if (outStatus === "pending") {
    return (
      <button type="button" disabled className="btn btn-secondary">
        Menunggu persetujuan
      </button>
    );
  }
  if (inStatus === "pending") {
    return <RespondForms requesterId={targetId} />;
  }
  return <AddFriendForm targetId={targetId} />;
}
