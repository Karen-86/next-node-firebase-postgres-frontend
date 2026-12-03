import { create } from "zustand"
import type { User as AuthUser } from "firebase/auth"
import type { User, UserApiResponse } from "@/modules/users/types"
import * as authApi from "@/modules/auth/api"
import * as usersApi from "@/modules/users/api"

const noop = () => {}

type AuthStore = {
  authUser: AuthUser | null | undefined
  isAuthUserLoading: boolean
  setIsAuthUserLoading: (_: boolean) => void
  setAuthUser: (_: any) => void
  reset: () => void
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  authUser: undefined, // firebase returns null or User. undefined means loading

  isAuthUserLoading: false,

  setIsAuthUserLoading: (v: boolean) => set({ isAuthUserLoading: v }),
  setAuthUser: (v: any) =>  set({ authUser: v }) ,

  reset: () => {
    set({
      authUser: undefined,
      isAuthUserLoading: false,
    })
  },
}))
