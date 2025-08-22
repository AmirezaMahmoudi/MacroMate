"use client";

import React from "react";
import Link from "next/link";
import { ModeToggle } from "../ui/mode-toggle";
import { Button } from "../ui/button";
import { SignedIn, SignedOut, useUser, SignOutButton } from "@clerk/nextjs";

// shadcn components
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Icons
import { LayoutDashboard, LogOut } from "lucide-react";

const Navbar = () => {
  const { isSignedIn, isLoaded, user } = useUser();

  // Loading state
  if (!isLoaded) {
    return (
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90 sticky top-0 z-50">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Brand
          </Link>
          <div className="flex items-center gap-3">
            <ModeToggle />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90 sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-xl tracking-tight text-foreground hover:text-primary transition-colors"
        >
          Brand
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          {["About", "Services", "Blog", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 bg-primary h-0.5 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        {/* Right Side: Theme Toggle + Auth Controls */}
        <div className="flex items-center gap-3">
          <ModeToggle />

          <SignedOut>
            <Button asChild size="sm" className="rounded-full px-4 font-medium">
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </SignedOut>

          <SignedIn>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="flex items-center  rounded-full transition-transform hover:scale-105"
                  aria-label="Open user menu"
                >
                  <Avatar className="h-8 w-8 border border-border">
                    <AvatarImage src={user?.imageUrl || ""} alt={user?.fullName || "User"} />
                    <AvatarFallback className="text-xs font-medium bg-primary/10 text-primary">
                      {user?.firstName && user?.lastName
                        ? `${user.firstName[0]}${user.lastName[0]}`
                        : user?.firstName
                        ? user.firstName[0]
                        : user?.emailAddresses[0]?.emailAddress[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-48 p-1 rounded-lg border bg-popover text-popover-foreground shadow-lg"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2.5 px-2 py-1.5 text-sm hover:bg-accent cursor-pointer rounded"
                  >
                    <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="my-1 bg-border" />

                <DropdownMenuItem asChild>
                  <div
                    className="flex items-center gap-2.5 px-2 py-1.5 text-sm text-red-500 bg-red-600/20 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer rounded transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <SignOutButton redirectUrl="/" />
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;