import React from "react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container px-6 mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-mono text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-sm text-muted-foreground flex items-center gap-2">
          Designed with intention.
        </p>
      </div>
    </footer>
  );
}
