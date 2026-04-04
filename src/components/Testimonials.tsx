import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Marquee } from '@/components/ui/3d-testimonails';

const testimonials = [
  {
    name: 'Malik T.',
    username: '@malik_vibes',
    body: "L'ambiance était électrique ! On se sent vraiment en sécurité et bien entourés. Montréal avait besoin de ça.",
    img: 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Montréal, QC',
  },
  {
    name: 'Aïcha B.',
    username: '@aicha_chic',
    body: "Les DJs sont incroyables, ils savent exactement comment faire monter l'énergie de la foule. Une nuit mémorable.",
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Québec, QC',
  },
  {
    name: 'Jordan M.',
    username: '@jordan_mtl',
    body: "Une organisation au top du début à la fin. Le service VIP est impeccable, on est traités comme des rois.",
    img: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Montréal, QC',
  },
  {
    name: 'Naomi R.',
    username: '@naomi_energy',
    body: "La communauté est tellement accueillante, j'ai rencontré des gens formidables. L'énergie est contagieuse.",
    img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Toronto, ON',
  },
  {
    name: 'Koffi A.',
    username: '@koffi_prestige',
    body: "Chaque événement est une nouvelle expérience. Le souci du détail et le standing sont impressionnants.",
    img: 'https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Montréal, QC',
  },
  {
    name: 'Imani S.',
    username: '@imani_glow',
    body: "Sécurité discrète mais efficace, on peut s'amuser sans stress. L'ambiance All White était juste parfaite.",
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Ottawa, ON',
  },
  {
    name: 'Darnell J.',
    username: '@darnell_night',
    body: "Le meilleur mix de sons afro-urbains en ville. Une foule magnifique et une ambiance chic. Incontournable.",
    img: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Montréal, QC',
  },
  {
    name: 'Zahra K.',
    username: '@zahra_culture',
    body: "On sent la passion derrière chaque événement. C'est plus qu'une fête, c'est une célébration de notre culture.",
    img: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=100',
    country: '🇨🇦 Laval, QC',
  },
];

interface TestimonialCardProps {
  img: string;
  name: string;
  username: string;
  body: string;
  country: string;
  key?: string;
}

function TestimonialCard({ img, name, username, body, country }: TestimonialCardProps) {
  return (
    <Card className="w-64 bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 border border-primary/30">
            <AvatarImage src={img} alt={name} />
            <AvatarFallback className="bg-primary/20 text-primary">{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <figcaption className="text-sm font-bold text-white flex items-center gap-2">
              {name} <span className="text-xs opacity-60">{country}</span>
            </figcaption>
            <p className="text-xs font-medium text-primary">{username}</p>
          </div>
        </div>
        <blockquote className="mt-4 text-sm text-white/70 leading-relaxed italic">"{body}"</blockquote>
      </CardContent>
    </Card>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-24 overflow-hidden bg-black relative">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-4 block">Témoignages</span>
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-6">
          L'Expérience <span className="text-primary">Vécue</span>
        </h2>
        <p className="text-white/50 max-w-2xl mx-auto">
          Découvrez ce que nos membres disent de l'atmosphère unique d'Ivoire Production.
        </p>
      </div>

      <div className="relative flex h-[600px] w-full flex-row items-center justify-center overflow-hidden gap-4 md:gap-6 [perspective:1000px]">
        <div
          className="flex flex-row items-center gap-4 md:gap-6"
          style={{
            transform:
              'rotateX(15deg) rotateY(-10deg) rotateZ(5deg)',
          }}
        >
          {/* Column 1: Downward (reverse) */}
          <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:40s]">
            {testimonials.slice(0, 3).map((review, i) => (
              <TestimonialCard 
                key={`${review.username}-${i}`} 
                img={review.img}
                name={review.name}
                username={review.username}
                body={review.body}
                country={review.country}
              />
            ))}
          </Marquee>
          
          {/* Column 2: Upward (default) - Hidden on mobile */}
          <Marquee vertical pauseOnHover repeat={3} className="[--duration:35s] hidden sm:flex">
            {testimonials.slice(3, 6).map((review, i) => (
              <TestimonialCard 
                key={`${review.username}-rev-${i}`} 
                img={review.img}
                name={review.name}
                username={review.username}
                body={review.body}
                country={review.country}
              />
            ))}
          </Marquee>
          
          {/* Column 3: Downward (reverse) - Hidden on small tablets */}
          <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:45s] hidden lg:flex">
            {testimonials.slice(6, 8).concat(testimonials.slice(0, 1)).map((review, i) => (
              <TestimonialCard 
                key={`${review.username}-3rd-${i}`} 
                img={review.img}
                name={review.name}
                username={review.username}
                body={review.body}
                country={review.country}
              />
            ))}
          </Marquee>
          
          {/* Gradient overlays for depth */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black"></div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/20"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/20"></div>
        </div>
      </div>
    </section>
  );
}
