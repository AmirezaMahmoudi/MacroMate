import { SignUp } from "@clerk/nextjs";
import React from "react";

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <SignUp />
    </main>
  );
}
