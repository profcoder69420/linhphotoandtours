import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1655097777728-b9b56af9ff7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYW5jb3V2ZXIlMjBkb3dudG93biUyMHNreWxpbmUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Vancouver Skyline',
      location: 'Vancouver, BC',
    },
    {
      src: 'https://images.unsplash.com/photo-1647806153459-0a3cd92b37f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWxnYXJ5JTIwZG93bnRvd24lMjB0b3dlcnMlMjBjaXR5c2NhcGV8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Calgary Downtown',
      location: 'Calgary, AB',
    },
    {
      src: 'https://images.unsplash.com/photo-1653152043683-56eb036240d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTdGFubGV5JTIwUGFyayUyMFZhbmNvdXZlciUyMG5hdHVyZXxlbnwxfHx8fDE3NzI5NDY1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Stanley Park',
      location: 'Vancouver, BC',
    },
    {
      src: 'https://images.unsplash.com/photo-1598919351212-22500fed30d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYW5mZiUyMExha2UlMjBMb3Vpc2UlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Lake Louise',
      location: 'Banff, AB',
    },
    {
      src: 'https://images.unsplash.com/photo-1560996043-f896c5844d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYW5hZGlhbiUyMFJvY2t5JTIwTW91bnRhaW5zJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3Mjk0NjUyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Rocky Mountains',
      location: 'Alberta, Canada',
    },
    {
      src: 'https://images.unsplash.com/photo-1690685941691-655f2bada8db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHcmFudmlsbGUlMjBJc2xhbmQlMjBWYW5jb3V2ZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzcyOTQ2NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Granville Island',
      location: 'Vancouver, BC',
    },
    {
      src: 'https://images.unsplash.com/photo-1645224743658-a0b8cb0e109c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYW5hZGlhbiUyMHdpbGRlcm5lc3MlMjBmb3Jlc3QlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Canadian Wilderness',
      location: 'British Columbia',
    },
    {
      src: 'https://images.unsplash.com/photo-1739590485766-fad3dadd2056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwcGhvdG9ncmFwaHklMjBjYW1lcmElMjB0cmF2ZWx8ZW58MXx8fHwxNzcyOTQ2NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Capturing Memories',
      location: 'Canada',
    },
    {
      src: 'https://images.unsplash.com/photo-1734776910096-51027bc6e8a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjBzY2VuaWMlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI5NDY1Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Scenic Journey',
      location: 'Canada',
    },
    {
      src: 'https://images.unsplash.com/photo-1599239666190-1655ebc94a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBbGJlcnRhJTIwY293Ym95JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3Mjk0NjUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Alberta Landscape',
      location: 'Calgary, AB',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl mb-6">Gallery</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explore stunning imagery from our tours across Vancouver and Calgary. These are the moments we help you capture—breathtaking landscapes, iconic landmarks, and the beauty of Western Canada.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer"
                onClick={() => setSelectedImage(image.src)}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-semibold">{image.title}</h3>
                    <p className="text-sm text-white/80">{image.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-4xl hover:text-amber-500 transition-colors"
            aria-label="Close"
          >
            ×
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Create Your Own Gallery</h2>
          <p className="text-xl text-slate-600 mb-8">
            Every tour includes professionally edited photos. Your memories, beautifully preserved.
          </p>
          <a
            href="/contact"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition-colors inline-block"
          >
            Book Your Tour
          </a>
        </div>
      </section>
    </div>
  );
}
