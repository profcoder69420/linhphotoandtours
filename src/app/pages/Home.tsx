import { Link } from 'react-router';
import { Camera, MapPin, Image, Users } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1655097777728-b9b56af9ff7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYW5jb3V2ZXIlMjBkb3dudG93biUyMHNreWxpbmUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Vancouver skyline with mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl mb-6">Expore The Beauty of Canada</h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Personalized photography tours in Vancouver and Calgary. Explore hidden gems, capture breathtaking moments, and bring home memories that last forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tours/vancouver"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition-colors inline-block"
            >
              Explore Vancouver
            </Link>
            <Link
              to="/tours/calgary"
              className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-3 rounded-lg transition-colors inline-block"
            >
              Discover Calgary
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Why Choose LinhPhoto&Tours</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We combine expert local knowledge with professional photography to create an unforgettable experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="size-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-2">Professional Photography</h3>
              <p className="text-slate-600">
                Expert photographers capture your journey with stunning, high-quality images
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="size-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-2">Hidden Gems</h3>
              <p className="text-slate-600">
                Discover secret spots and iconic locations known only to locals
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="size-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-2">Private Experience</h3>
              <p className="text-slate-600">
                Fully customized tours tailored to your preferences and schedule
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image className="size-8 text-amber-600" />
              </div>
              <h3 className="text-xl mb-2">All Photos Included</h3>
              <p className="text-slate-600">
                Receive professionally edited high-resolution images after your tour
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Our Destinations</h2>
            <p className="text-lg text-slate-600">
              Two incredible cities, countless unforgettable moments
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Vancouver Card */}
            <Link to="/tours/vancouver" className="group relative overflow-hidden rounded-2xl shadow-lg h-96 block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1653152043683-56eb036240d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTdGFubGV5JTIwUGFyayUyMFZhbmNvdXZlciUyMG5hdHVyZXxlbnwxfHx8fDE3NzI5NDY1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Vancouver nature"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl mb-2">Vancouver, BC</h3>
                <p className="text-lg text-white/90 mb-4">
                  Ocean meets mountains. Explore vibrant city life, lush forests, and stunning coastal views.
                </p>
                <span className="text-amber-400 group-hover:underline">Explore Vancouver Tours →</span>
              </div>
            </Link>

            {/* Calgary Card */}
            <Link to="/tours/calgary" className="group relative overflow-hidden rounded-2xl shadow-lg h-96 block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1647806153459-0a3cd92b37f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWxnYXJ5JTIwZG93bnRvd24lMjB0b3dlcnMlMjBjaXR5c2NhcGV8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Calgary cityscape"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl mb-2">Calgary, AB</h3>
                <p className="text-lg text-white/90 mb-4">
                  Gateway to the Rockies. Experience western culture, urban sophistication, and mountain majesty.
                </p>
                <span className="text-amber-400 group-hover:underline">Explore Calgary Tours →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-4">
                "An absolutely incredible experience! The photographer knew all the best spots in Vancouver, and the photos turned out stunning. This was the highlight of our trip."
              </p>
              <p className="font-semibold">— Sarah & Michael</p>
              <p className="text-sm text-slate-500">New York, USA</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-4">
                "We wanted to see Calgary beyond the tourist spots, and this tour delivered. Professional, personalized, and the photos are museum-quality. Highly recommend!"
              </p>
              <p className="font-semibold">— James Chen</p>
              <p className="text-sm text-slate-500">Singapore</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-4">
                "Worth every penny. The attention to detail, the local knowledge, and the beautiful photos made this an unforgettable experience. We'll be back!"
              </p>
              <p className="font-semibold">— Emma & David</p>
              <p className="text-sm text-slate-500">London, UK</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Ready to Create Your Story?</h2>
          <p className="text-xl mb-8 text-white/90">
            Book your personalized photography tour today and discover Canada like never before
          </p>
          <Link
            to="/contact"
            className="bg-white text-amber-600 hover:bg-slate-100 px-8 py-3 rounded-lg transition-colors inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
