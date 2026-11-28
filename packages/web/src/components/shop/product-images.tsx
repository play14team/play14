"use client"

import Image from "next/image"
import { useState } from "react"
import type { ShopProduct } from "./products"

type Side = "front" | "back"

interface ProductImagesProps {
  images: ShopProduct["images"]
  name: string
  labels: Record<Side, string>
  /** Accessible name for the front/back switch, e.g. "Choose a view". */
  groupLabel: string
}

export default function ProductImages({ images, name, labels, groupLabel }: ProductImagesProps) {
  const [side, setSide] = useState<Side>("front")
  const sides: Side[] = images.back ? ["front", "back"] : ["front"]

  if (sides.length === 1) {
    return (
      <div className="shop-card-image">
        <Image src={images.front} alt={name} width={600} height={600} className="is-active" />
      </div>
    )
  }

  return (
    <div className="shop-card-image">
      {/* Both sides are rendered and cross-faded, so switching never waits on a download. */}
      {sides.map((s) => (
        <Image
          key={s}
          src={images[s] as string}
          alt={`${name} – ${labels[s]}`}
          width={600}
          height={600}
          className={s === side ? "is-active" : undefined}
          aria-hidden={s !== side}
        />
      ))}
      <div className="shop-card-sides" role="group" aria-label={groupLabel}>
        {sides.map((s) => (
          <button key={s} type="button" aria-pressed={s === side} onClick={() => setSide(s)}>
            {labels[s]}
          </button>
        ))}
      </div>
    </div>
  )
}
