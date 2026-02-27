/**
 * User Repository Interface
 * Abstract interface for user data operations
 * Allows swapping implementations (Drizzle, Firestore, etc.) without changing business logic
 */

export interface IUserRepository {
  /**
   * Find a user by their unique ID
   * @param userId - The user's unique identifier
   * @returns User object or null if not found
   */
  findById(userId: string): Promise<User | null>;

  /**
   * Update user information
   * @param userId - The user's unique identifier
   * @param data - Partial user data to update
   * @returns Updated user object
   */
  update(userId: string, data: Partial<UpdateUserData>): Promise<User>;
}

/**
 * User entity
 */
export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User update data
 */
export interface UpdateUserData {
  name?: string;
  email?: string;
  image?: string | null;
}
