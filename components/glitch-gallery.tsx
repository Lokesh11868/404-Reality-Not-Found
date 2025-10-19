"use client"

import type React from "react"
import { useState } from "react"
import Card3D from "./3d-card"
import { mockImages } from "@/lib/mock-images"

interface GlitchImage {
  id: string
  title: string
  description: string
  category: string
  imageQuery: string
  country?: string
  region?: string
}

const categoryColors = {
  reality: "border-cyan-400/50 text-cyan-400",
  chaos: "border-red-500/50 text-red-500",
  system: "border-yellow-400/50 text-yellow-400",
  entity: "border-magenta-500/50 text-magenta-500",
  artifact: "border-purple-400/50 text-purple-400",
  monument: "border-orange-400/50 text-orange-400",
  vehicle: "border-blue-400/50 text-blue-400",
  instrument: "border-pink-400/50 text-pink-400",
  tradition: "border-indigo-400/50 text-indigo-400",
  landscape: "border-green-400/50 text-green-400",
  machine: "border-red-400/50 text-red-400",
  people: "border-magenta-500/50 text-magenta-500",
}

const getImageUrl = (seed: string, width: number, height: number, query: string) => {
  const effectiveSeed = encodeURIComponent(seed.trim().toLowerCase())
  const searchQuery = encodeURIComponent(query || "apocalypse")
  return `https://loremflickr.com/${width}/${height}/${searchQuery}?lock=${effectiveSeed}`
}

export default function GlitchGallery() {
  const [images] = useState<GlitchImage[]>(mockImages)

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<GlitchImage | null>(null)

  const filteredImages = selectedCategory ? images.filter((img) => img.category === selectedCategory) : images

  const uniqueCategories = Array.from(new Set(images.map((img) => img.category)))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-secondary mb-2 font-mono neon-text">GLITCH GALLERY</h2>
      <p className="text-muted-foreground text-sm mb-6 font-mono">{filteredImages.length} ARTIFACTS DETECTED</p>

      {/* Category filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 text-sm font-mono border transition-all ${
            selectedCategory === null
              ? "bg-secondary text-background border-secondary"
              : "bg-muted text-muted-foreground border-border hover:border-secondary/50"
          }`}
        >
          ALL
        </button>
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-sm font-mono border transition-all capitalize ${
              selectedCategory === cat
                ? `${categoryColors[cat as keyof typeof categoryColors]} bg-muted/50`
                : "bg-muted text-muted-foreground border-border hover:border-secondary/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredImages.map((image) => (
          <Card3D key={image.id}>
            <div
              className={`border ${categoryColors[image.category as keyof typeof categoryColors] || "border-secondary/50"} bg-card/50 backdrop-blur-sm overflow-hidden shadow-lg shadow-secondary/20 hover:shadow-secondary/40 transition-all cursor-pointer group`}
              onClick={() => setSelectedImage(image)}
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative overflow-hidden">
                <img
                  src={getImageUrl(image.id ?? image.imageQuery, 400, 400, image.imageQuery)}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    e.currentTarget.src = `https://placehold.co/400x400/1a1a1a/00ffff?text=${encodeURIComponent(image.title)}`
                  }}
                />

                {/* Glitch effect overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        0deg,
                        rgba(255, 59, 59, 0.15),
                        rgba(255, 59, 59, 0.15) 1px,
                        transparent 1px,
                        transparent 2px
                      )`,
                      animation: "scan-lines 8s linear infinite",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-center px-4">
                    <div className="text-secondary font-mono text-sm font-bold mb-2 group-hover:glitch-severe">
                      {image.title}
                    </div>
                    <div className="text-xs text-muted-foreground">{image.category.toUpperCase()}</div>
                  </div>
                </div>
              </div>

              {/* Info bar */}
              <div className="p-4 border-t border-border">
                <div className="text-xs text-muted-foreground mb-2 truncate">{image.country || "UNKNOWN"}</div>
                <div className="text-xs text-secondary font-mono truncate">{image.title}</div>
              </div>
            </div>
          </Card3D>
        ))}
      </div>

      {/* Image detail modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="border border-secondary/50 bg-card/90 backdrop-blur-sm p-8 max-w-2xl w-full shadow-lg shadow-secondary/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-secondary font-mono mb-2">{selectedImage.title}</h3>
                <p className="text-sm text-muted-foreground font-mono">{selectedImage.description}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-muted-foreground hover:text-foreground text-2xl"
              >
                ✕
              </button>
            </div>

            <img
              src={getImageUrl(selectedImage.id ?? selectedImage.imageQuery, 800, 600, selectedImage.imageQuery)}
              alt={selectedImage.title}
              className="w-full aspect-video object-cover rounded mb-6 border border-secondary/30"
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.src = `https://placehold.co/800x600/1a1a1a/00ffff?text=${encodeURIComponent(selectedImage.title)}`
              }}
            />

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-xs text-muted-foreground mb-1">CATEGORY</div>
                <div
                  className={`text-sm font-mono ${categoryColors[selectedImage.category as keyof typeof categoryColors]}`}
                >
                  {selectedImage.category.toUpperCase()}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">ORIGIN</div>
                <div className="text-sm font-mono text-secondary">{selectedImage.country || "UNKNOWN"}</div>
              </div>
            </div>

            <button
              onClick={() => setSelectedImage(null)}
              className="w-full px-4 py-2 bg-primary text-primary-foreground border border-primary font-mono text-sm hover:shadow-lg hover:shadow-primary/50 transition-all"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
