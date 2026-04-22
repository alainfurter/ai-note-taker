import { auth, currentUser } from "@clerk/nextjs/server";
import type { User } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function getOrCreateAppUser(): Promise<User | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  const email =
    clerkUser?.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId)
      ?.emailAddress ??
    clerkUser?.emailAddresses[0]?.emailAddress ??
    `${userId}@users.clerk`;

  const nameParts = [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean);
  const name =
    clerkUser?.fullName ||
    (nameParts.length ? nameParts.join(" ") : null);

  return prisma.user.upsert({
    where: { clerkId: userId },
    create: {
      clerkId: userId,
      email,
      name: name || null,
    },
    update: {
      email,
      name: name || null,
    },
  });
}
