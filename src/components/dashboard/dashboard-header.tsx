'use client';

import Image from 'next/image';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { logout } from '@/lib/actions';
import type { User } from '@/lib/definitions';

export function DashboardHeader({ user }: { user: User }) {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-10 shadow-sm">
      <div className="flex items-center gap-2">
        <Image
          src="https://estoresedu.com/estores_logo-transformed.png"
          alt="eStores WorkHub Logo"
          width={120}
          height={32}
          unoptimized
        />
      </div>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex-1 sm:flex-initial">
          <p className="text-sm text-right">
            Welcome, <span className="font-semibold">{user.name} ({user.role})</span>
          </p>
        </div>
        <form action={logout}>
          <Button variant="outline" size="sm" className="border-black">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </form>
      </div>
    </header>
  );
}
