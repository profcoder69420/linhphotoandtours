import { Link } from 'react-router';
import { Calendar, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Stories() {
  const stories = [
    {
      id: 1,
      title: 'Vancouver: Where the Ocean Meets the Sky',
      excerpt: 'There\'s a magic to Vancouver that\'s hard to put into words. Perhaps it\'s the way the morning mist rolls off the Pacific, wrapping the city in a soft embrace...',
      content: 'There\'s a magic to Vancouver that\'s hard to put into words. Perhaps it\'s the way the morning mist rolls off the Pacific, wrapping the city in a soft embrace before the sun burns it away. Or maybe it\'s the unexpected sight of snow-capped mountains rising behind gleaming downtown towers—a reminder that wilderness is never far away. Vancouver is a city that refuses to choose between nature and urban sophistication. Here, you can sip espresso at a waterfront café while watching float planes take off, then thirty minutes later find yourself deep in a temperate rainforest where thousand-year-old cedars dwarf the trails. Stanley Park alone is larger than New York\'s Central Park, with its seawall offering endless photography opportunities as the light changes throughout the day. For photographers and travelers alike, Vancouver presents a rare gift: diversity compressed into a small, accessible area. The challenge isn\'t finding beauty—it\'s choosing which beauty to capture first.',
      image: 'https://images.unsplash.com/photo-1655097777728-b9b56af9ff7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYW5jb3V2ZXIlMjBkb3dudG93biUyMHNreWxpbmUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: 'March 5, 2026',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Calgary: The Gateway to Western Dreams',
      excerpt: 'Calgary sits on the edge of possibility. To the east, the prairies roll out in golden waves. To the west, the Rocky Mountains rise like ancient sentinels...',
      content: 'Calgary sits on the edge of possibility. To the east, the prairies roll out in golden waves. To the west, the Rocky Mountains rise like ancient sentinels. This is a city defined by its horizons—big sky country where you can see weather systems approaching from miles away, where sunsets paint the entire western sky in shades of amber and crimson. The city itself pulses with an energy that\'s uniquely Albertan: confident, forward-thinking, yet deeply connected to its cowboy roots. Every July, the Calgary Stampede transforms the city into the self-proclaimed "Greatest Outdoor Show on Earth," but Calgary\'s western spirit runs year-round. What makes Calgary exceptional for photography tours is the light. The high altitude and clear air create a luminosity that\'s almost ethereal, especially during golden hour when the downtown towers glow against the mountain backdrop. Within an hour\'s drive, you can be standing at the shores of turquoise mountain lakes that look almost too beautiful to be real. Calgary isn\'t just a stopover to the mountains—it\'s a destination that deserves to be explored, photographed, and remembered.',
      image: 'https://images.unsplash.com/photo-1647806153459-0a3cd92b37f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWxnYXJ5JTIwZG93bnRvd24lMjB0b3dlcnMlMjBjaXR5c2NhcGV8ZW58MXx8fHwxNzcyOTQ2NTI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: 'March 1, 2026',
      readTime: '6 min read',
    },
    {
      id: 3,
      title: 'The Canadian Rockies: A Photographer\'s Paradise',
      excerpt: 'Some landscapes are so stunning they almost defy photography. How do you capture the impossible blue of Lake Louise? How do you convey the scale of a mountain range...',
      content: 'Some landscapes are so stunning they almost defy photography. How do you capture the impossible blue of Lake Louise? How do you convey the scale of a mountain range that stretches beyond sight? The Canadian Rockies present this beautiful challenge to every photographer who visits. These aren\'t just mountains—they\'re a masterclass in natural beauty. Glacial lakes so vivid they look photoshopped. Alpine meadows exploding with wildflowers. Wildlife that appears like actors on a carefully staged set: a grizzly bear ambling across a slope, a bull elk bugling at dawn, mountain goats perched impossibly on cliff faces. The Rockies teach patience. Sometimes the perfect shot means waiting as clouds part to reveal a peak, or returning to the same location at sunrise when the light transforms everything. Our photography tours to the Rockies from Calgary aren\'t rushed tourist stops. We chase the light, find the angles that most visitors miss, and give you time to really see these mountains—not through a windshield, but immersed in their presence. Because the Rockies aren\'t just a backdrop. They\'re a testament to the raw, overwhelming power of nature.',
      image: 'https://images.unsplash.com/photo-1560996043-f896c5844d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYW5hZGlhbiUyMFJvY2t5JTIwTW91bnRhaW5zJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3Mjk0NjUyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: 'February 20, 2026',
      readTime: '7 min read',
    },
    {
      id: 4,
      title: 'The Art of Travel Photography: Beyond the Tourist Shot',
      excerpt: 'Anyone can take a photo. But capturing the essence of a place—its soul, its story, its feeling—that takes something more...',
      content: 'Anyone can take a photo. But capturing the essence of a place—its soul, its story, its feeling—that takes something more. This is what we mean when we talk about photography tours versus sightseeing. We\'re not just showing you where to point your camera. We\'re teaching you to see. Light is everything. The same location can be mundane at noon and magical at sunrise. Understanding golden hour isn\'t just photography jargon—it\'s the difference between a snapshot and a memory you\'ll treasure. Composition matters. The rule of thirds isn\'t a rule, it\'s a suggestion—but knowing when to follow it and when to break it transforms good photos into great ones. Context tells the story. Sometimes the best travel photos aren\'t of famous landmarks but of small moments: the steam rising from a coffee cup at a café window, footprints in fresh snow, the way light filters through forest canopy. Our professional photographers don\'t just take your picture at famous spots. They help you understand what makes an image compelling, share the tricks of the trade, and ensure you leave with technical skills along with beautiful photos. Because the best souvenir from any trip isn\'t what you buy—it\'s what you create.',
      image: 'https://images.unsplash.com/photo-1739590485766-fad3dadd2056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwcGhvdG9ncmFwaHklMjBjYW1lcmElMjB0cmF2ZWx8ZW58MXx8fHwxNzcyOTQ2NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: 'February 10, 2026',
      readTime: '8 min read',
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl mb-6">Stories from the Lens</h1>
          <p className="text-xl text-slate-600">
            Tales of adventure, photography insights, and the beauty of Western Canada
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="pb-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {stories.map((story) => (
              <article key={story.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="size-4" />
                      <span>{story.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="size-4" />
                      <span>{story.readTime}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl mb-3 hover:text-amber-600 transition-colors">
                    {story.title}
                  </h2>
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {story.excerpt}
                  </p>
                  
                  <button 
                    onClick={() => {
                      const modal = document.getElementById(`story-${story.id}`);
                      if (modal) modal.classList.remove('hidden');
                    }}
                    className="text-amber-600 hover:text-amber-700 font-semibold"
                  >
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modals for full stories */}
      {stories.map((story) => (
        <div
          key={`modal-${story.id}`}
          id={`story-${story.id}`}
          className="hidden fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              e.currentTarget.classList.add('hidden');
            }
          }}
        >
          <div className="bg-white rounded-xl max-w-4xl w-full my-8">
            <div className="relative h-80">
              <ImageWithFallback
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover rounded-t-xl"
              />
              <button
                onClick={(e) => {
                  const modal = e.currentTarget.closest('.fixed');
                  if (modal) modal.classList.add('hidden');
                }}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-900 size-10 rounded-full flex items-center justify-center text-2xl"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="size-4" />
                  <span>{story.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="size-4" />
                  <span>{story.readTime}</span>
                </div>
              </div>
              
              <h2 className="text-4xl mb-6">{story.title}</h2>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {story.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Start Your Own Story</h2>
          <p className="text-xl text-slate-600 mb-8">
            Every journey begins with a single step. Let's make yours unforgettable.
          </p>
          <Link
            to="/contact"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition-colors inline-block"
          >
            Plan Your Tour
          </Link>
        </div>
      </section>
    </div>
  );
}
