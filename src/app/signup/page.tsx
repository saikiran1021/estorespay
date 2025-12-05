import Link from "next/link";
import { Suspense } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <>
      <Card className="border-black/20 shadow-lg">
        <CardHeader className="items-center text-center">
           <Image
            src="https://estoresedu.com/estores_logo-transformed.png"
            alt="eStores WorkHub Logo"
            width={300}
            height={80}
            priority
            unoptimized
          />
          <h1 className="text-2xl font-bold text-primary pt-2" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
            eStores WorkHub
          </h1>
          <CardDescription className="pt-2">
            Enter your details to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div>Loading...</div>}>
            <SignupForm />
          </Suspense>
        </CardContent>
      </Card>
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in here
        </Link>
      </p>
    </>
  );
}
