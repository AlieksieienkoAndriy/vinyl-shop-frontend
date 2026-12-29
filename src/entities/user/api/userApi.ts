import { request } from "@/shared/api";
import { mapUser } from "../model/mapper";
import type { User, UserDto } from "../model/types";

/** Resolves to null when there is no user with this email */
export async function getUserByEmail(
  email: string,
  signal?: AbortSignal,
): Promise<User | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const dtos = await request<UserDto[]>(
    `/users?email=${encodeURIComponent(normalizedEmail)}`,
    { signal },
  );

  const [dto] = dtos;
  return dto === undefined ? null : mapUser(dto);
}
