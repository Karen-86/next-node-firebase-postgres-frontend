import React, { useState, useEffect } from "react"
import { LOCAL_DATA } from "@/constants/index"
import type { User } from "@/modules/users/types"

const { avatarPlaceholderImage } = LOCAL_DATA.images

const ProfileHeader = ({ user }: { user: User }) => {
  return (
    <div className="profile-header">
      <div className="flex flex-col gap-5 sm:flex-row items-start">
        <div className="avatar w-[170px]">
          <div className="relative h-0 w-[100%] overflow-hidden rounded-full border-2 border-white bg-white pt-[100%] shadow-[0_0_6px_rgba(0,0,0,0.3)]">
            <img
              src={user.base64PhotoURL || user.photoURL || avatarPlaceholderImage}
              className="absolute top-0 left-0 block h-full w-full bg-gray-50 object-cover"
              alt=""
            />
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold">{user.displayName}</h2>
          <div className="max-w-[380px] text-sm font-medium text-gray-500">{user.bio}</div>
        </div>

        <div className="">
          {user.roles?.map((role) => (
            <div className="text-xs font-semibold text-black/70 italic">{role}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader
