"use client"

import React, { useEffect, useState } from "react"
import { ButtonDemo, BreadcrumbDemo, TableSkeleton } from "@/components/index"
import { DataTableDemo } from "./data-table/DataTableDemo"
import { Payment, columns } from "./data-table/columns"
import { LOCAL_DATA } from "@/constants/index"
import { Card, CardContent } from "@/components/ui/card"
import { useUserStore } from "@/modules/users/store"

const {} = LOCAL_DATA.images

const breadcrumbItems = [
  {
    label: "Dashboard",
  },
]

const Page = () => {
  const [filteredUsers, setFilteredUsers] = useState<Payment[]>([])

  const isUsersLoading = useUserStore((s) => s.isUsersLoading)
  const getUsersAsync = useUserStore((s) => s.getUsersAsync)
  const currentUser = useUserStore((s) => s.currentUser)

  const users = useUserStore((s) => s.users)

  const getFilteredUsers = (): Payment[] => {
    return users.map((item: any) => {
      return {
        status: "active",
        ...item,
        name: item.name || "",
      }
    })
  }

  useEffect(() => {
    if (!users.length) return

    const data = getFilteredUsers()

    setFilteredUsers(data)
  }, [users])

  useEffect(() => {
    if(!currentUser) return
    getUsersAsync()
  }, [currentUser])

  // old, delete after some time
  // useEffect(() => {
  //   if (!users.length) return
  //   const _users: any = users

  //   const getData = (): Payment[] => {
  //     return _users
  //       .filter((item: any) => item.isDeleted !== true)
  //       .map((item: any) => {
  //         return {
  //           status: "active",
  //           ...item,
  //           name: item.name || "",
  //         }
  //       })
  //   }

  //   const data = getData()

  //   setFilteredUsers(data)
  // }, [users])

  return (
    <main className="dashboard-page p-5 pt-1">
      <h2 className="mb-1 text-2xl">Dashboard</h2>
      <BreadcrumbDemo items={breadcrumbItems} />
      <br />

      <Card className="mb-37.5">
        <CardContent>
          {isUsersLoading ? (
            <TableSkeleton value="client loading (users)..." />
          ) : (
            <DataTableDemo data={filteredUsers} columns={columns} />
          )}
        </CardContent>
      </Card>
    </main>
  )
}

export default Page
