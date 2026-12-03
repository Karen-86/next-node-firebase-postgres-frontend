
/* ---------------- DOMAIN / UI ---------------- */

export type User = {
  id: string;
  authId: string;
  displayName: string;
  email: string;
  bio?: string;
  photoURL?: string;
  base64PhotoURL?: string;
  roles: [string];
}

/* ---------------- API REQUESTS ---------------- */

export type CreateUserInput = {
  displayName: string;
  email: string;
  bio?: string;
  photoURL?: string;
  base64PhotoURL?: string;
  roles?: [string];
};

export type UpdateUserInput = Partial<CreateUserInput>;

/* ---------------- API RESPONSES ---------------- */

export type UserApi = User & {
  createdAt: string;
  updatedAt: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type UsersApiResponse = ApiResponse<UserApi[]>
export type UserApiResponse = ApiResponse<UserApi>