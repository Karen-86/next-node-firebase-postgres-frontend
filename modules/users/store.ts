import { create } from "zustand"
import type { User, UserApiResponse, UsersApiResponse } from "@/modules/users/types"
import { useAuthStore } from "@/modules/auth/store"
import * as usersApi from "@/modules/users/api"

const noop = () => {}

type UserStore = {
  users: User[]
  isUsersLoading: boolean

  currentUser: User | null
  isCurrentUserLoading: boolean
  isCurrentUserDeleting: boolean

  targetUser: User | null
  isUserLoading: boolean
  isUserDeleting: boolean
  isUserUpdating: boolean
  isUserRolesUpdating: boolean

  getUsersAsync: (params?: any) => Promise<UsersApiResponse>

  getCurrentUserAsync: (params?: any) => Promise<UserApiResponse>
  updateCurrentUserAsync: (params?: any) => Promise<UserApiResponse>
  deleteCurrentUserAsync: (params?: any) => Promise<UserApiResponse>
  setIsCurrentUserLoading: (_: boolean) => void

  getUserAsync: (params?: any) => Promise<UserApiResponse>
  updateUserAsync: (params?: any) => Promise<UserApiResponse>
  updateUserRolesAsync: (params?: any) => Promise<UserApiResponse>
  deleteUserAsync: (params?: any) => Promise<UserApiResponse>
}

export const useUserStore = create<UserStore>((set, get) => ({
  users: [],
  isUsersLoading: true,

  // currentUser: {},
  currentUser: null,
  isCurrentUserLoading: false,
  isCurrentUserDeleting: false,

  // targetUser: {},
  targetUser: null,
  isUserLoading: false,
  isUserUpdating: false,
  isUserDeleting: false,
  isUserRolesUpdating: false,

  // /* ---------- CURRENT USER ---------- */

  getCurrentUserAsync: async ({ successCB = noop, errorCB = noop } = {}) => {
    set({ isCurrentUserLoading: true })

    try {
      const resData = await usersApi.getCurrentUser()

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData.data, " =getCurrentUserAsync=")

      set({ currentUser: { ...resData.data } })

      successCB(resData)
      return resData
    } finally {
      set({ isCurrentUserLoading: false })
    }
  },

  updateCurrentUserAsync: async ({ fields = {}, successCB = noop, errorCB = noop }) => {
    set({ isUserUpdating: true })

    try {
      const resData = await usersApi.updateCurrentUser({ body: fields })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =updateCurrentUserAsync=")

      await get().getCurrentUserAsync()

      successCB({
        ...resData,
        message: resData.message || "Profile has been updated successfully.",
      })
      return resData
    } finally {
      set({ isUserUpdating: false })
    }
  },

  deleteCurrentUserAsync: async ({ successCB = noop, errorCB = noop }) => {
    set({ isCurrentUserDeleting: true })
    try {
      const resData = await usersApi.deleteCurrentUser()

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =deleteCurrentUser=")

      // setTimeout(() => handleSignOut(), 3000)

      successCB(resData)
      return resData
    } finally {
      set({ isCurrentUserDeleting: false })
    }
  },

  setIsCurrentUserLoading: (v: boolean) => set({ isCurrentUserLoading: v }),

  // /* ---------- ANY USER ---------- */

  getUsersAsync: async ({ successCB = noop, errorCB = noop } = {}) => {
    set({ isUsersLoading: true })

    try {
      const resdata = await usersApi.getUsers()

      if (!resdata.success) {
        errorCB(resdata)
        return resdata
      }

      console.log(resdata, " =getUsersAsync=")

      set({ users: resdata.data })
      successCB(resdata)
      return resdata
    } finally {
      set({ isUsersLoading: false })
    }
  },

  getUserAsync: async ({ userId = "", successCB = noop, errorCB = noop }) => {
    set({ isUserLoading: true })

    try {
      const resData = await usersApi.getUser({ id: userId })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData.data, " =getUserAsync=")

      set({ targetUser: { ...resData.data } })

      successCB(resData)
      return resData
    } finally {
      set({ isUserLoading: false })
    }
  },

  updateUserAsync: async ({ userId = "", fields = {}, successCB = noop, errorCB = noop }) => {
    set({ isUserUpdating: true })

    try {
      const resData = await usersApi.updateUser({ id: userId, body: fields })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =updateUserAsync=")

      await get().getUsersAsync()

      successCB({ ...resData, message: resData.message || "User has been updated successfully." })
      return { resData }
    } finally {
      set({ isUserUpdating: false })
    }
  },

  updateUserRolesAsync: async ({
    userId = "",
    fields = {},
    successCB = noop,
    errorCB = noop,
    warningCB = noop,
  }) => {
    set({ isUserRolesUpdating: true })

    try {
      const resData = await usersApi.updateUserRoles({ id: userId, body: fields })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =updateUserRolesAsync=")

      successCB({
        ...resData,
        message: resData.message || "User roles has been updated successfully.",
      })
      return resData
    } finally {
      set({ isUserRolesUpdating: false })
    }
  },

  deleteUserAsync: async ({ userId = "", successCB = noop, errorCB = noop }) => {
    set({ isUserDeleting: true })
    try {
      const resData = await usersApi.deleteUser({ id: userId })

      if (!resData.success) {
        errorCB(resData)
        return resData
      }

      console.log(resData, " =deleteUserAsync=")

      await get().getUsersAsync()

      successCB({ message: resData.message || "User has been deleted successfully." })
      return resData
    } finally {
      set({ isUserDeleting: false })
    }
  },
}))
