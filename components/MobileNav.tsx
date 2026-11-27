'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Link from 'next/link';

export function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" />}
      >
        <Menu className="w-5 h-5" />
      </SheetTrigger>
      <SheetContent side="right" className="p-6">
        <SheetTitle>Navigation</SheetTitle>
        <nav className="flex flex-col gap-1 mt-2">
          {links.map(link => (
            <SheetClose
              key={link.href}
              render={
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-muted transition-colors"
                />
              }
            >
              {link.label}
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
