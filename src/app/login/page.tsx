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
import { LoginForm } from "@/components/auth/login-form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle } from "lucide-react";

export default function LoginPage({ searchParams }: { searchParams: { signup?: string, accountDeleted?: string } }) {
  return (
    <>
      {searchParams.signup === 'success' && (
        <Alert className="mb-4 border-primary/50 bg-secondary">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Signup Successful!</AlertTitle>
          <AlertDescription>
            You can now sign in with your new account.
          </AlertDescription>
        </Alert>
      )}
       {searchParams.accountDeleted === 'true' && (
        <Alert className="mb-4 border-primary/50 bg-secondary">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Account Deleted</AlertTitle>
          <AlertDescription>
            Your account has been successfully deleted.
          </AlertDescription>
        </Alert>
      )}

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
            Sign in to access your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
          </Suspense>
        </CardContent>
      </Card>
      <p className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-semibold text-primary hover:underline">
          Sign up here
        </Link>
      </p>

      <Card className="mt-8 border-2 border-dashed border-muted-foreground/50 bg-white">
        <CardHeader>
          <CardTitle className="text-base font-medium">Demo Credentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
           <div>
            <p className="font-semibold text-foreground">Super Admin:</p>
            <p>superadmin@estores.com / superadmin123</p>
            <p>superadmin2@estores.com / superadmin123</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">Admin:</p>
            <p>admin@estores.com / admin123</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">Employee:</p>
            <p>employee@estores.com / password123</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">User:</p>
            <p>user@estores.com / password123</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">College:</p>
            <p>college@estores.com / password123</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">Industry:</p>
            <p>industry@estores.com / password123</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
