"use client"

import React, { useState } from "react"
import { Label } from "@/components/ui/label"
import { compressImage, convertToBase64 } from "@/lib/utils/imageUtils"
import { LOCAL_DATA } from "@/constants"

const { placeholderImage } = LOCAL_DATA.images

export default function UploadImage({ label="Image", id = "", url = null, callback = () => {} }: any) {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadedImage(file)

    const compressedBlob = await compressImage(file, 300)
    const imageBase64 = await convertToBase64(compressedBlob)

    callback({ id, url: imageBase64, alt: file.name })
  }

  return (
    <div className="mb-5 grid items-center gap-1.5">
      <Label className="w-fit text-sm font-medium">{label}</Label>
      <div className="mb-3 flex items-center justify-center rounded-md border-2 border-dashed border-input p-4">
        <label className="cursor-pointer text-sm font-semibold text-gray-600">
          {uploadedImage ? (
            <div className="text-center">
              <img
                src={URL.createObjectURL(uploadedImage)}
                alt="uploaded"
                className="mx-auto block h-[200px] w-[300px] object-contain"
              />
              {/* <p>Image Uploaded</p> */}
            </div>
          ) : (
            <div className="text-center">
              <img
                src={url}
                alt=""
                className="mx-auto block h-[200px] w-[300px] object-contain"
              />
              {/* {plusImage} */}
              {/* <p>Click to upload image</p> */}
            </div>
          )}
          <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
        </label>
      </div>
    </div>
  )
}
