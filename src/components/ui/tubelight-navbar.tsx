"use client";

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLocation, Link } from "react-router-dom"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const location = useLocation();

  useEffect(() => {
    // Only run scrollspy if on the home page
    if (location.pathname !== "/") {
      const currentItem = items.find(item => item.url === location.pathname);
      if (currentItem) {
          setActiveTab(currentItem.name);
      } else {
          setActiveTab("");
      }
      return;
    }

    // Advanced dynamic scroll-end detection
    const handleScroll = () => {
      if (isScrolling.current) {
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          isScrolling.current = false;
        }, 150); // Mute observer until 150ms after the last scroll event is painted
      }
    };
    
    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolling.current) return;

        const visibleEntries = entries.filter((entry) => entry.isIntersecting);

        if (visibleEntries.length > 0) {
          const middleOfScreen = window.innerHeight / 2;
          
          const closestEntry = visibleEntries.reduce((prev, current) => {
            const prevDistance = Math.abs(prev.boundingClientRect.top + prev.boundingClientRect.height / 2 - middleOfScreen);
            const currentDistance = Math.abs(current.boundingClientRect.top + current.boundingClientRect.height / 2 - middleOfScreen);
            return currentDistance < prevDistance ? current : prev;
          });

          const id = closestEntry.target.id;
          const matchedItem = items.find((item) => item.url.endsWith(`#${id}`));
          
          if (matchedItem) {
            setActiveTab(matchedItem.name);
          }
        }
      },
      {
        root: null,
        rootMargin: "-10% 0px -10% 0px",
        threshold: Array.from({ length: 20 }, (_, i) => i / 20),
      }
    );

    items.forEach(item => {
        const isHashLink = item.url.startsWith('#') || item.url.startsWith('/#');
        if (isHashLink) {
          const hashIndex = item.url.indexOf('#');
          const hashString = item.url.substring(hashIndex);
          const section = document.querySelector(hashString);
          if (section) {
             observer.observe(section);
          }
        }
    });

    return () => {
       window.removeEventListener("scroll", handleScroll);
       if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
       observer.disconnect();
    };
  }, [items, location.pathname]); // removed activeTab to prevent massive performance tear-downs

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:bottom-auto sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:mb-0 sm:pt-6 pointer-events-none",
        className,
      )}
    >
      <div className="flex items-center gap-3 bg-background/5 border border-border backdrop-blur-lg py-1 px-1 rounded-full shadow-lg pointer-events-auto">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <Link
              key={item.name}
              to={item.url}
              onClick={(e) => {
                if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
                isScrolling.current = true;
                setActiveTab(item.name);
                
                const targetUrl = new URL(item.url, window.location.origin);
                if (targetUrl.pathname === location.pathname && targetUrl.hash) {
                  e.preventDefault();
                  const element = document.querySelector(targetUrl.hash);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                    window.history.pushState(null, '', item.url);
                  }
                }

                // Fallback failsafe in case browser aborts scroll events prematurely
                scrollTimeout.current = setTimeout(() => {
                    isScrolling.current = false;
                }, 2000);
              }}
              className={cn(
                "relative cursor-pointer text-sm font-semibold px-6 py-2 rounded-full transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-12 h-6 bg-primary/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-primary/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-primary/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
