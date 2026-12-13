"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

const Error = ({ error, reset }: ErrorProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-semibold">{error.message || "Something went wrong!"}</h2>

      <p className="text-gray-500">An unexpected error occurred. Please try again.</p>

      <button onClick={() => reset()} className="rounded-md bg-black px-5 py-2 text-white">
        Try again
      </button>
    </main>
  );
};

export default Error;
