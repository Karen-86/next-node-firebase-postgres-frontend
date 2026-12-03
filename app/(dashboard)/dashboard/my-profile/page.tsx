"use client"

import { BreadcrumbDemo, Separator } from "@/components/index"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import ProfileHeader from "./profile-header/ProfileHeader"
import { useUserStore } from "@/modules/users/store"

import type { User } from "@/modules/users/types"

const breadcrumbItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
  },
  {
    label: "My Profile",
  },
]

const Page = () => {
  const currentUser = useUserStore((s) => s.currentUser)
  const isCurrentUserLoading = useUserStore((s) => s.isCurrentUserLoading)

  return (
    <main className="pages-page p-5 pt-1">
      <h2 className="mb-1 text-2xl">My Profile</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />
      <Card className="relative mb-[150px] min-h-[500px]">
        <CardContent className="realtive">
          {isCurrentUserLoading ? (
            <div className="absolute top-0 left-0 flex h-full w-full flex-col p-3">
              <Skeleton className="mb-3 h-40 w-full animation-duration-[0.8s]" />
              <Skeleton className="w-full flex-1 animation-duration-[0.8s]" />
            </div>
          ) : !currentUser ? (
            "Empty"
          ) : (
            <>
              <ProfileHeader user={currentUser} />
              <UserInfoBlock user={currentUser} />
            </>
          )}
        </CardContent>
      </Card>
    </main>
  )
}

// USER INFO BLOCK
const UserInfoBlock = ({ user }: { user: User }) => {
  return (
    <div className="relative py-5">
      <Separator title="Details" className="mb-3" titleClassName="bg-white" />
      <div className="">
        <div className="mb-3 flex items-center justify-between gap-5 border-b-1 border-dashed border-input px-3 py-1 text-sm">
          <div className="font-bold">Name:</div>
          <div>{user.displayName || "-"}</div>
        </div>
        <div className="mb-3 flex items-center justify-between gap-5 border-b-1 border-dashed border-input px-3 py-1 text-sm">
          <div className="font-bold">Email:</div>
          <div>{user.email || "-"}</div>
        </div>
      </div>
    </div>
  )
}

export default Page
