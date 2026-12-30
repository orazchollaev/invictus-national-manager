/**
 * The mod market in Firebase: sign-in and Firestore. firestore.rules decides who may
 * do what. Android only; `market.ts` loads devRemote.ts instead under `pnpm dev`.
 */
import { FirebaseAuthentication, type User } from "@capacitor-firebase/authentication"
import {
  Bytes,
  FieldValue,
  FirebaseFirestore,
  type QueryNonFilterConstraint,
  type Timestamp,
} from "@capacitor-firebase/firestore"
import {
  PAGE_SIZE,
  type MarketMod,
  type MarketPage,
  type MarketSort,
  type MarketUser,
  type NewMarketMod,
  type ReportReason,
} from "./types"

// The plugins are used directly, never returned from an async function: a Capacitor
// plugin answers `then` too, so a promise holding one never settles.

type ModDoc = Omit<MarketMod, "id" | "createdAt"> & { createdAt: Timestamp | null }

const toMod = (id: string, d: ModDoc): MarketMod => ({
  ...d,
  id,
  createdAt: d.createdAt?.toMillis() ?? 0,
})

const toUser = (u: User | null): MarketUser | null =>
  u && { uid: u.uid, name: u.displayName?.trim() ?? "" }

export async function currentUser(): Promise<MarketUser | null> {
  return toUser((await FirebaseAuthentication.getCurrentUser()).user)
}

export async function signIn(): Promise<MarketUser | null> {
  return toUser((await FirebaseAuthentication.signInWithGoogle()).user)
}

export async function signOut(): Promise<void> {
  await FirebaseAuthentication.signOut()
}

/** Firebase refuses with `requires-recent-login` when the sign-in is old. */
export async function deleteUser(): Promise<void> {
  await FirebaseAuthentication.deleteUser()
}

export async function listMods(sort: MarketSort, cursor: string | null): Promise<MarketPage> {
  const queryConstraints: QueryNonFilterConstraint[] = [
    {
      type: "orderBy",
      fieldPath: sort === "popular" ? "downloads" : "createdAt",
      directionStr: "desc",
    },
  ]
  if (cursor) queryConstraints.push({ type: "startAfter", reference: `mods/${cursor}` })
  queryConstraints.push({ type: "limit", limit: PAGE_SIZE })
  const { snapshots } = await FirebaseFirestore.getCollection<ModDoc>({
    reference: "mods",
    queryConstraints,
  })
  return {
    mods: snapshots.flatMap((s) => (s.data ? [toMod(s.id, s.data)] : [])),
    cursor: snapshots.length === PAGE_SIZE ? snapshots[snapshots.length - 1].id : null,
  }
}

export async function listByAuthor(uid: string): Promise<MarketMod[]> {
  const { snapshots } = await FirebaseFirestore.getCollection<ModDoc>({
    reference: "mods",
    compositeFilter: {
      type: "and",
      queryConstraints: [{ type: "where", fieldPath: "authorUid", opStr: "==", value: uid }],
    },
  })
  return snapshots.flatMap((s) => (s.data ? [toMod(s.id, s.data)] : []))
}

/** The packed mod, or null when it is gone. */
export async function getFile(id: string): Promise<Uint8Array | null> {
  const { snapshot } = await FirebaseFirestore.getDocument<{ data: Bytes }>({
    reference: `files/${id}`,
  })
  return snapshot.data?.data.toUint8Array() ?? null
}

export async function create({ id, ...mod }: NewMarketMod, file: Uint8Array): Promise<void> {
  await FirebaseFirestore.writeBatch({
    operations: [
      {
        type: "set",
        reference: `mods/${id}`,
        data: { ...mod, downloads: 0, createdAt: FieldValue.serverTimestamp() },
      },
      {
        type: "set",
        reference: `files/${id}`,
        data: { authorUid: mod.authorUid, data: Bytes.fromUint8Array(file) },
      },
    ],
  })
}

export async function remove(ids: string[]): Promise<void> {
  if (!ids.length) return
  await FirebaseFirestore.writeBatch({
    operations: ids.flatMap((id) => [
      { type: "delete" as const, reference: `mods/${id}` },
      { type: "delete" as const, reference: `files/${id}` },
    ]),
  })
}

/** Counts a download once per user: the rules refuse a second record for the same mod. */
export async function countDownload(mod: MarketMod, uid: string): Promise<void> {
  await FirebaseFirestore.writeBatch({
    operations: [
      {
        type: "set",
        reference: `downloads/${mod.id}_${mod.key}_${uid}`,
        data: { modId: mod.id, uid, createdAt: FieldValue.serverTimestamp() },
      },
      {
        type: "update",
        reference: `mods/${mod.id}`,
        data: { downloads: FieldValue.increment(1) },
      },
    ],
  })
}

export async function report(mod: MarketMod, uid: string, reason: ReportReason): Promise<void> {
  await FirebaseFirestore.setDocument({
    reference: `reports/${mod.id}_${mod.key}_${uid}`,
    data: {
      modId: mod.id,
      modName: mod.name,
      uid,
      reason,
      createdAt: FieldValue.serverTimestamp(),
    },
  })
}
