import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, AnimatePresence } from 'motion/react';

export type IMenu = {
  id: number;
  title: string;
  url: string;
  dropdown?: boolean;
  items?: IMenuDropdownItem[];
};

export type IMenuDropdownItem = {
  id: number;
  title: string;
  url: string;
  badge?: string;
  meta?: string;
};

type MenuProps = {
  list: IMenu[];
  className?: string;
};

export default function NavbarMenu({ list, className }: MenuProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <MotionConfig transition={{ bounce: 0, type: 'tween', duration: 0.15 }}>
      <nav className={`relative ${className ?? ''}`}>
        <ul className="flex items-center">
          {list.map((item) => (
            <li key={item.id} className="relative">
              <Link
                to={item.url}
                className={`relative flex items-center justify-center gap-1.5 rounded-lg px-6 py-2.5 text-[11px] font-black uppercase tracking-[0.2em] transition-colors duration-150 
                  ${hovered === item.id ? 'text-primary' : 'text-white/60'} 
                  hover:text-primary`}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {item.title}
                {item.dropdown && (
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${hovered === item.id ? 'rotate-180 text-primary' : 'text-white/30'}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </Link>

              {/* Underline indicator for non-dropdown items */}
              {hovered === item.id && !item.dropdown && (
                <motion.div
                  layoutId="nav-cursor"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4/5 bg-primary rounded-full"
                />
              )}

              {/* Animated Dropdown */}
              {item.dropdown && item.items && (
                <AnimatePresence>
                  {hovered === item.id && (
                    <div
                      className="absolute left-0 top-full z-50 pt-3"
                      onMouseEnter={() => setHovered(item.id)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <motion.div
                        layoutId="nav-dropdown"
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="w-72 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden"
                      >
                        {/* Dropdown header */}
                        <div className="px-5 pt-4 pb-2 border-b border-white/5">
                          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">{item.title}</p>
                        </div>
                        <div className="p-2">
                          {item.items.map((nav, i) => (
                            <motion.div
                              key={nav.id}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.04 }}
                            >
                              <Link
                                to={nav.url}
                                onClick={() => setHovered(null)}
                                className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-white/5 hover:text-primary transition-all duration-150 group"
                              >
                                <div className="flex-1 min-w-0">
                                  <p className="text-white text-xs font-black uppercase tracking-[0.1em] truncate group-hover:text-primary transition-colors">
                                    {nav.title}
                                  </p>
                                  {nav.meta && (
                                    <p className="text-white/30 text-[10px] font-medium mt-0.5">{nav.meta}</p>
                                  )}
                                </div>
                                {nav.badge && (
                                  <span className="ml-3 shrink-0 bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border border-primary/20">
                                    {nav.badge}
                                  </span>
                                )}
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                        {/* Footer CTA */}
                        <div className="px-4 pb-4 pt-1 border-t border-white/5">
                          <Link
                            to={item.url}
                            onClick={() => setHovered(null)}
                            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary/20 transition-colors"
                          >
                            Voir tous les événements →
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </MotionConfig>
  );
}
