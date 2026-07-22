"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl border border-slate-200 bg-white p-2 shadow lg:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          />

          <div className="fixed left-0 top-0 z-50 h-full w-72 bg-white lg:hidden">

            <div className="flex justify-end p-4">

              <button
                type="button"
                onClick={() => setOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>

            </div>

            <Sidebar />

          </div>
        </>
      )}
    </>
  );
}