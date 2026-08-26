"use client";

import React from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/slices/authSlice";
import { Button } from "@/components/ui/button";

export default function Home() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-4 text-foreground font-sans">
        <h1 className="text-2xl font-bold">Hello world</h1>
        {user && (
          <p className="text-sm text-muted-foreground">
            Welcome, {user.firstName} {user.lastName} ({user.role})
          </p>
        )}
        <Button variant="outline" size="sm" onClick={() => dispatch(logout())}>
          Logout
        </Button>
      </div>
    </ProtectedRoute>
  );
}
