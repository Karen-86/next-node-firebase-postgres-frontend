"use client"
import React from "react"
import { ReactNode, useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { onAuthStateChanged, User } from "firebase/auth"
import { auth } from "@/lib/firebase/config/firebaseClient"
import { LoadingScreen } from "@/components/loading-screen/LoadingScreen"
import useAutoLogout from "@/hooks/useAutoLogout"
import { useAuthStore } from "@/modules/auth/store"
import { useUserStore } from "@/modules/users/store"
import { successAlert, errorAlert, warningAlert } from "@/lib/utils/alert"
import * as authApi from "@/modules/auth/api"
import { useAuthActions } from "./hooks/useAuthActions"


const guestRoutes = ["/sign-in", "/sign-up", "/forgot-password"]
const protectedPrefix = "/dashboard"

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const getCurrentUserAsync = useUserStore((s) => s.getCurrentUserAsync)

  const setAuthUser = useAuthStore((s) => s.setAuthUser)
  const authUser = useAuthStore((s) => s.authUser)
  const isCurrentUserLoading = useUserStore((s) => s.isCurrentUserLoading)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => setAuthUser(user))
    return () => unsubscribe()
  }, [])

  useEffect(() => {
    // console.log(authUser, " auth.user")

    // auth user loading (prevents page glitch)
    if (authUser === undefined) return

    if (authUser && guestRoutes.includes(pathname)) {
      router.replace("/dashboard")
      return
    }

    if (!authUser && pathname.startsWith(protectedPrefix)) {
      // successAlert("You’ve signed out successfully!")
      router.replace("/sign-in")
    }
  }, [authUser, pathname])

  useEffect(() => {
    console.log(authUser, " auth.user")
    if (authUser && !isCurrentUserLoading) getCurrentUserAsync()
  }, [authUser])

  useAutoLogout(24 * 60 * 60 * 1000)

  if (
    authUser === undefined &&
    pathname.startsWith("/dashboard") &&
    !guestRoutes.includes(pathname)
  )
    return <LoadingScreen value="client loading (auth user)..." />

  return <>{children}</>
}
