"use client";

import dynamic from "next/dynamic";

const Avatar = dynamic(() => import("./Avatar"), { ssr: false });

export function AvatarCard() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_35%,#ffffff,#d3e9e2)]">
      <Avatar />
    </div>
  );
}
