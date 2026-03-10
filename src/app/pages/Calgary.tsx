import { Link } from 'react-router';
import { Clock, Users, Camera, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Calgary() {
  const tours = [
    {
      title: 'Urban Calgary',
      duration: '4 hours',
      price: 'Contact for pricing',
      description: 'Discover Calgary\'s modern skyline, cultural districts, and the spirit of the west in this comprehensive city tour.',
      highlights: [
        'Calgary Tower views',
        'Stephen Avenue Walk',
        'Prince\'s Island Park',
        'East Village & RiverWalk',
        'Downtown architecture',
      ],
      image: 'https://images.unsplash.com/photo-1647806153459-0a3cd92b37f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWxnYXJ5JTIwZG93bnRvd24lMjB0b3dlcnMlMjBjaXR5c2NhcGV8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Rockies Gateway',
      duration: '8 hours',
      price: 'Contact for pricing',
      description: 'Journey to the majestic Canadian Rockies with stops at Banff, Lake Louise, and spectacular mountain viewpoints.',
      highlights: [
        'Banff townsite',
        'Lake Louise',
        'Moraine Lake',
        'Mountain wildlife',
        'Alpine photography',
      ],
      image: 'https://images.unsplash.com/photo-1598919351212-22500fed30d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYW5mZiUyMExha2UlMjBMb3Vpc2UlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Western Heritage',
      duration: '5 hours',
      price: 'Contact for pricing',
      description: 'Experience Calgary\'s cowboy culture, historic sites, and the landscapes that define Alberta\'s western spirit.',
      highlights: [
        'Heritage Park',
        'Calgary Stampede grounds',
        'Foothills landscapes',
        'Ranch country',
        'Western sunset photography',
      ],
      image: 'https://images.unsplash.com/photo-1599239666190-1655ebc94a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBbGJlcnRhJTIwY293Ym95JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3Mjk0NjUzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1647806153459-0a3cd92b37f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWxnYXJ5JTIwZG93bnRvd24lMjB0b3dlcnMlMjBjaXR5c2NhcGV8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Calgary skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-4">Calgary Tours</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Gateway to the Rockies, heart of the west
          </p>
        </div>
      </section>

      {/* About Calgary Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-6 text-center">Discover Calgary</h2>
          <p className="text-lg text-slate-700 mb-6">
            Calgary is where modern sophistication meets authentic western heritage. This dynamic city sits on the edge of the prairies, with the majestic Rocky Mountains rising dramatically on the western horizon. It's a place of contrasts—gleaming skyscrapers and cowboy culture, urban energy and wilderness solitude.
          </p>
          <p className="text-lg text-slate-700 mb-6">
            Our Calgary tours capture the essence of this unique city and its spectacular surroundings. From the contemporary glass towers of downtown to the historic Stampede grounds, from Prince's Island Park to the gateway of the Canadian Rockies, we'll show you Calgary through a photographer's lens. The big sky, the endless views, and the play of light on the mountains create photographic opportunities unlike anywhere else in Canada.
          </p>
          <p className="text-lg text-slate-700">
            Whether you're drawn to urban architecture, mountain landscapes, or western culture, your private tour will be crafted to showcase what matters most to you. And with our professional photographers, you'll be part of the story while bringing home images that capture the spirit of Alberta.
          </p>
        </div>
      </section>

      {/* Tours Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl mb-12 text-center">Our Calgary Tours</h2>
          
          <div className="space-y-12">
            {tours.map((tour, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <ImageWithFallback
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-80 object-cover rounded-xl shadow-lg"
                  />
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3 className="text-3xl mb-4">{tour.title}</h3>
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="size-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="size-4" />
                      <span>Private tour</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Camera className="size-4" />
                      <span>Professional photos included</span>
                    </div>
                  </div>
                  <p className="text-lg text-slate-700 mb-6">{tour.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Tour Highlights:</h4>
                    <ul className="space-y-2">
                      {tour.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-700">
                          <CheckCircle className="size-5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Link
                      to="/contact"
                      className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition-colors"
                    >
                      Book This Tour
                    </Link>
                    <span className="text-slate-600">{tour.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-12 text-center">Every Tour Includes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">Professional Photography</h3>
                <p className="text-slate-600">Expert photographer capturing your journey with high-end equipment</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">All Edited Photos</h3>
                <p className="text-slate-600">50-100+ professionally edited high-resolution images</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">Private Transportation</h3>
                <p className="text-slate-600">Comfortable vehicle with experienced local guide</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">Custom Itinerary</h3>
                <p className="text-slate-600">Tailored to your interests and photography goals</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">Local Expertise</h3>
                <p className="text-slate-600">Insider knowledge of the best spots and timing</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <CheckCircle className="size-6 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl mb-2">Flexible Schedule</h3>
                <p className="text-slate-600">Start times and pace adjusted to your preferences</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Ready to Explore Calgary?</h2>
          <p className="text-xl mb-8 text-white/90">
            Let's create your perfect Calgary & Rockies experience
          </p>
          <Link
            to="/contact"
            className="bg-white text-amber-600 hover:bg-slate-100 px-8 py-3 rounded-lg transition-colors inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
