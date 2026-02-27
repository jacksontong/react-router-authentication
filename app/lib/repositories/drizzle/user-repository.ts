import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { user } from "@/lib/db/schema";
import type {
  IUserRepository,
  User,
  UpdateUserData,
} from "../interfaces/user-repository";

/**
 * Drizzle ORM implementation of User Repository
 * This implementation can be swapped with a Firestore or other database adapter
 */
export class DrizzleUserRepository implements IUserRepository {
  async findById(userId: string): Promise<User | null> {
    const result = await db.select().from(user).where(eq(user.id, userId)).limit(1);

    if (!result || result.length === 0) {
      return null;
    }

    return this.mapToUser(result[0]);
  }

  async update(userId: string, data: Partial<UpdateUserData>): Promise<User> {
    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (data.name !== undefined) {
      updateData.name = data.name;
    }
    if (data.email !== undefined) {
      updateData.email = data.email;
    }
    if (data.image !== undefined) {
      updateData.image = data.image;
    }

    const result = await db
      .update(user)
      .set(updateData)
      .where(eq(user.id, userId))
      .returning();

    if (!result || result.length === 0) {
      throw new Error(`User with ID ${userId} not found`);
    }

    return this.mapToUser(result[0]);
  }

  /**
   * Map database row to User entity
   */
  private mapToUser(row: typeof user.$inferSelect): User {
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      emailVerified: row.emailVerified,
      image: row.image,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }
}

// Export singleton instance
export const userRepository = new DrizzleUserRepository();
