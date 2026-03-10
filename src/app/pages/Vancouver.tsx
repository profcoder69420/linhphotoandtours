import { Link } from 'react-router';
import { Clock, Users, Camera, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Vancouver() {
  const tours = [
    {
      title: 'Classic Vancouver',
      duration: '4 hours',
      price: 'Contact for pricing',
      description: 'Explore Vancouver\'s most iconic locations including Stanley Park, Granville Island, and the downtown waterfront.',
      highlights: [
        'Stanley Park Seawall',
        'Granville Island Public Market',
        'Canada Place & Waterfront',
        'Gastown Steam Clock',
        'English Bay Sunset',
      ],
      image: 'https://images.unsplash.com/photo-1653152043683-56eb036240d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTdGFubGV5JTIwUGFyayUyMFZhbmNvdXZlciUyMG5hdHVyZXxlbnwxfHx8fDE3NzI5NDY1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Mountain & City',
      duration: '6 hours',
      price: 'Contact for pricing',
      description: 'Experience the perfect blend of urban sophistication and mountain wilderness with breathtaking views.',
      highlights: [
        'Grouse Mountain or Cypress',
        'Capilano Suspension Bridge',
        'Downtown Vancouver',
        'North Shore viewpoints',
        'Mountain sunset photography',
      ],
      image: 'https://images.unsplash.com/photo-1655097777728-b9b56af9ff7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYW5jb3V2ZXIlMjBkb3dudG93biUyMHNreWxpbmUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Hidden Gems',
      duration: '5 hours',
      price: 'Contact for pricing',
      description: 'Discover Vancouver\'s secret spots, local neighborhoods, and unique perspectives that tourists never see.',
      highlights: [
        'Secret beach locations',
        'Local artisan neighborhoods',
        'Hidden viewpoints',
        'Street art & murals',
        'Local cafes & markets',
      ],
      image: 'https://images.unsplash.com/photo-1690685941691-655f2bada8db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHcmFudmlsbGUlMjBJc2xhbmQlMjBWYW5jb3V2ZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzcyOTQ2NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1655097777728-b9b56af9ff7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYW5jb3V2ZXIlMjBkb3dudG93biUyMHNreWxpbmUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Vancouver skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-4">Vancouver Tours</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Where ocean meets mountains, and every corner tells a story
          </p>
        </div>
      </section>

      {/* About Vancouver Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-6 text-center">Discover Vancouver</h2>
          <p className="text-lg text-slate-700 mb-6">
            Vancouver is a rare jewel where urban sophistication meets pristine wilderness. Nestled between the Pacific Ocean and the Coast Mountains, this city offers an unparalleled backdrop for photography enthusiasts and travelers seeking beauty in every frame.
          </p>
          <p className="text-lg text-slate-700 mb-6">
            Our Vancouver tours take you beyond the postcard views. We'll guide you through the misty rainforests of Stanley Park, the vibrant markets of Granville Island, and secret viewpoints where the city's glass towers reflect the snow-capped mountains. Whether it's the golden hour at English Bay or the electric energy of downtown at twilight, every moment is crafted for unforgettable photographs.
          </p>
          <p className="text-lg text-slate-700">
            Each tour is completely private and customized to your interests. Want to focus on architecture? Nature? Street life? We'll design the perfect itinerary while our professional photographers ensure you're in the frame, creating memories you'll treasure forever.
          </p>
        </div>
      </section>

      {/* Tours Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl mb-12 text-center">Our Vancouver Tours</h2>
          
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
          <h2 className="text-4xl mb-6">Ready to Explore Vancouver?</h2>
          <p className="text-xl mb-8 text-white/90">
            Let's create your perfect Vancouver experience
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
