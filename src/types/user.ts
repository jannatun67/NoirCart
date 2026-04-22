export interface User {
  _id: string;
  email: string;
  password: string;       // hashed with bcrypt
  name: string;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

/* ── Fields exposed to the client (no password) ── */
export type UserPublic = Omit<User, "password">;

/* ── Payload for user registration ── */
export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

/* ── Payload for user login ── */
export interface LoginInput {
  email: string;
  password: string;
}

/* ── JWT payload ── */
export interface JwtPayload {
  userId: string;
  email: string;
  role: "user" | "admin";
}