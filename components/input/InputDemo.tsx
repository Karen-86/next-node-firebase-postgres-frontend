"use client"

import React, { ReactNode, useId } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

type InputDemoProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string
  inputClassName?: string
  label?: ReactNode
  errorMessage?: string
  successMessage?: string
  message?: string
}

export function InputDemo({
  className = "",
  inputClassName = "",
  label = "",
  successMessage = "",
  errorMessage = "",
  message = "",
  ...props
}: InputDemoProps) {
  const id = useId()

  return (
    <div className={`field relative grid items-center gap-1.5 ${className}`}>
      {label && (
        <Label htmlFor={id} className="w-fit">
          {label}
        </Label>
      )}
      <Input id={id} {...props} className={`${inputClassName}`} />
      {successMessage && (
        <div className="valid-feedback text-xs text-green-600">{successMessage}</div>
      )}
      {errorMessage && <div className="invalid-feedback text-xs text-red-600">{errorMessage}</div>}
      {message && <div className="invalid-feedback text-xs text-black/40">{message}</div>}
    </div>
  )
}
