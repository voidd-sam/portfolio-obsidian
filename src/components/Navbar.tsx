import { Menu, Moon, Sun, TvMinimal, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/opensource", label: "Contributions" },
  { href: "/blogs", label: "Blogs" },
];

const themes = [
  { theme: "system", icon: TvMinimal, label: "System theme" },
  { theme: "light", icon: Sun, label: "Light theme" },
  { theme: "dark", icon: Moon, label: "Dark theme" },
] as const;

const ThemeSwitch = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: "light" | "dark" | "system") => void;
}) => (
  <Tabs
    value={value}
    onValueChange={(v) => onChange(v as "light" | "dark" | "system")}
  >
    <TabsList className="liquid-theme-list">
      {themes.map(({ theme, icon: Icon, label }) => (
        <TabsTrigger
          key={theme}
          value={theme}
          aria-label={label}
          title={label}
          className="liquid-theme-trigger"
        >
          <span className="liquid-theme-icon">
            <Icon aria-hidden="true" />
          </span>
        </TabsTrigger>
      ))}
    </TabsList>
  </Tabs>
);

const Navbar = () => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const currentTheme = theme ?? "system";
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 };

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        className={`nav-glass navbar-liquid fixed left-1/2 top-7 z-50 flex -translate-x-1/2 items-center px-5 sm:px-6 ${
          isScrolled ? "navbar-liquid--scrolled" : ""
        }`}
        animate={{
          height: isScrolled ? 62 : 72,
          scale: isScrolled ? 0.985 : 1,
        }}
        transition={transition}
      >
        <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start md:gap-4">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="liquid-navbar-logo shrink-0 whitespace-nowrap text-lg font-normal text-foreground sm:text-xl"
            style={{ fontFamily: "Amsterdam Handwriting" }}
          >
            @Sameerkhan
          </Link>

          <div className="hidden shrink-0 items-center gap-1 md:flex">
            {navItems.map(({ href, label }) => {
              const isActive = location.pathname.startsWith(href);

              return (
                <Link
                  key={label}
                  to={href}
                  className="liquid-nav-link nav-link whitespace-nowrap"
                  data-active={isActive}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="liquid-nav-active"
                      className="liquid-nav-active"
                      transition={transition}
                    />
                  )}
                  <span className="relative z-[1]">{label}</span>
                </Link>
              );
            })}
          </div>

          <div
            className="liquid-nav-divider hidden h-5 w-px shrink-0 md:block"
            aria-hidden="true"
          />

          <div className="hidden shrink-0 items-center md:flex">
            <ThemeSwitch value={currentTheme} onChange={setTheme} />
          </div>

          <button
            type="button"
            className="liquid-menu-toggle relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, rotate: -35, scale: 0.75 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: 0, rotate: 35, scale: 0.75 }
                }
                transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
                className="absolute flex items-center justify-center"
              >
                {isOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="nav-glass navbar-liquid navbar-liquid-mobile fixed left-1/2 top-[108px] z-50 flex w-[min(460px,calc(100%-24px))] -translate-x-1/2 origin-top flex-col gap-3 p-4 md:hidden"
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: -10, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? undefined
                : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex flex-col gap-1">
              {navItems.map(({ href, label }, index) => {
                const isActive = location.pathname.startsWith(href);

                return (
                  <motion.div
                    key={label}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -7 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : index * 0.035,
                    }}
                  >
                    <Link
                      to={href}
                      onClick={() => setIsOpen(false)}
                      className="liquid-mobile-link nav-link"
                      data-active={isActive}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span className="liquid-mobile-active-dot" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div
              className="liquid-mobile-divider h-px w-full"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between px-1">
              <span className="text-sm text-muted-foreground">Appearance</span>
              <ThemeSwitch value={currentTheme} onChange={setTheme} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
