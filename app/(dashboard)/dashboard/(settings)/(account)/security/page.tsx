"use client"

import React, { useEffect, useState } from "react"
import {
  BreadcrumbDemo,
  DeleteCurrentUserDialog,
  AddPasswordDialog,
  UpdatePasswordDialog,
} from "@/components/index"
import { Card, CardContent } from "@/components/ui/card"
import { useAuthStore } from "@/modules/auth/store"
import { useUserStore } from "@/modules/users/store"

const breadcrumbItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
  },
  {
    label: "Security",
  },
]

const Page = () => {
  return (
    <main className="pages-page mb-[150px] p-5 pt-1">
      <h2 className="mb-1 text-2xl">Security</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />
      <SettingsSecurity />
    </main>
  )
}

export const SettingsSecurity = () => {
  const [isEmailPasswordMethodEnabled, setIsEmailPasswordMethodEnabled] = useState(false)

  const currentUser = useUserStore((s) => s.currentUser)
  const authUser = useAuthStore((s) => s.authUser)
  // const getUsersAsync = useUserStore((s) => s.getUsersAsync)

  useEffect(() => {
    if (!authUser) return
    const _isEmailPasswordMethodEnabled = authUser.providerData.find(
      (item) => item.providerId === "password"
    )
    if (_isEmailPasswordMethodEnabled) setIsEmailPasswordMethodEnabled(true)
  }, [authUser])

  // useEffect(() => {
    // getUsersAsync()
  // }, [])

  return (
    <div className="settings-security">
      <Card className="">
        <CardContent className="text-xs font-medium">
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_1fr_1fr]">
            <div className="text-1xl font-semibold">Password</div>
            <div>{isEmailPasswordMethodEnabled && "•••••••••"}</div>
            <div>
              <div className="ml-auto w-fit">
                {!isEmailPasswordMethodEnabled && <AddPasswordDialog />}
                {isEmailPasswordMethodEnabled && <UpdatePasswordDialog />}
              </div>
            </div>
          </div>

          <hr className="my-4" />

          <div className="grid items-center gap-4 sm:grid-cols-[1fr_1fr_1fr]">
            <div className="text-1xl font-semibold">Delete account</div>
            <div></div>
            <div>
              <div className="ml-auto w-fit">
                <DeleteCurrentUserDialog />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Page
