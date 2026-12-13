import Image from "next/image";
import type { Show } from "@/types/api";
import { formatShowMeta } from "@/utils/formatShowMeta";

export function ShowCard({ show }: { show: Show }) {
  return (
    <li className="flex gap-3 rounded border border-zinc-800 p-3">
      {show.image && (
        <Image
          src={show.image}
          alt=""
          width={60}
          height={84}
          unoptimized
          className="h-21 w-15 rounded object-cover"
        />
      )}
      <div>
        <h2 className="font-medium">{show.title}</h2>
        <p className="text-sm text-zinc-400">{formatShowMeta(show)}</p>
      </div>
    </li>
  );
}
