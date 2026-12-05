import { str } from "./action-result";
import type { Driver } from "./types";

type EmergencyFields = Pick<
  Driver,
  "emergency_contact_name" | "emergency_contact_phone" | "emergency_contact2_name" | "emergency_contact2_phone"
>;

/** 緊急連絡先 (1人目・2人目) をフォームから読む。氏名と電話番号は片方だけの登録を認めない */
export function readEmergencyContacts(
  form: FormData,
  { requirePrimary }: { requirePrimary: boolean },
): { ok: true; fields: EmergencyFields } | { ok: false; message: string } {
  const fields: EmergencyFields = {
    emergency_contact_name: str(form, "emergency_contact_name"),
    emergency_contact_phone: str(form, "emergency_contact_phone"),
    emergency_contact2_name: str(form, "emergency_contact2_name"),
    emergency_contact2_phone: str(form, "emergency_contact2_phone"),
  };
  if (requirePrimary && (!fields.emergency_contact_name || !fields.emergency_contact_phone)) {
    return { ok: false, message: "緊急連絡先 (1人目) の氏名と電話番号を入力してください" };
  }
  for (const [n, name, phone] of [
    ["1人目", fields.emergency_contact_name, fields.emergency_contact_phone],
    ["2人目", fields.emergency_contact2_name, fields.emergency_contact2_phone],
  ] as const) {
    if (Boolean(name) !== Boolean(phone)) return { ok: false, message: `緊急連絡先 (${n}) は氏名と電話番号の両方を入力してください` };
  }
  if (!fields.emergency_contact_name && fields.emergency_contact2_name) {
    return { ok: false, message: "緊急連絡先は1人目から入力してください" };
  }
  return { ok: true, fields };
}

/** 緊急連絡先の一覧 (登録済みのものだけ) */
export function emergencyContacts(d: EmergencyFields) {
  return [
    { name: d.emergency_contact_name, phone: d.emergency_contact_phone },
    { name: d.emergency_contact2_name, phone: d.emergency_contact2_phone },
  ].filter((c) => c.name && c.phone);
}
