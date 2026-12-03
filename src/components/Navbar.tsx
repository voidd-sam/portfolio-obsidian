import { Menu, Moon, Sun, TvMinimal, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { useTheme } from "next-themes";
import { useState } from "react";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/opensource", label: "Contributions" },
  { href: "/blogs", label: "Blogs" },
];

const themes = [
  { theme: "system", icon: TvMinimal },
  { theme: "light", icon: Sun },
  { theme: "dark", icon: Moon },
];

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
    <TabsList className="flex gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
      {themes.map(({ theme, icon: Icon }) => (
        <TabsTrigger
          key={theme}
          value={theme}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-transparent text-muted-foreground transition-colors duration-180 hover:text-foreground data-[state=active]:bg-white/10 data-[state=active]:text-foreground! data-[state=active]:shadow-none dark:data-[state=active]:bg-white/10 dark:data-[state=active]:border-transparent"
        >
          <Icon className="size-[15px]" />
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

  return (
    <>
      <nav className="nav-glass fixed top-7 left-1/2 z-50 flex h-[68px] w-[min(450px,calc(100%-24px))] -translate-x-1/2 items-center px-5 sm:px-6">
        <div className="flex w-full items-center justify-between gap-3">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="shrink-0 text-lg font-normal text-foreground transition-opacity hover:opacity-80 sm:text-xl"
            style={{ fontFamily: "Amsterdam Handwriting" }}
          >
            @Sameerkhan
          </Link>

          {/* Desktop links: centred */}
          <div className="hidden flex-1 items-center justify-center gap-1 sm:flex">
            {navItems.map(({ href, label }) => (
              <Link
                key={label}
                to={href}
                className="nav-link"
                data-active={location.pathname.startsWith(href)}
              >
                {label}
              </Link>
            ))}
          </div>

          <div
            className="mx-1 hidden h-5 w-px shrink-0 bg-white/12 sm:block"
            aria-hidden="true"
          />

          <div className="hidden shrink-0 sm:flex">
            <ThemeSwitch value={currentTheme} onChange={setTheme} />
          </div>

          <button
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-180 hover:bg-white/[0.06] hover:text-foreground sm:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <Menu
              className={`absolute transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"}`}
              size={20}
            />
            <X
              className={`absolute transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`}
              size={20}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu (sibling of nav so its blur can see the background) */}
      <div
        className={`nav-glass fixed top-[88px] left-1/2 z-50 flex w-[min(640px,calc(100%-24px))] -translate-x-1/2 origin-top flex-col gap-3 rounded-3xl p-4 transition-all duration-200 sm:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1">
          {navItems.map(({ href, label }) => (
            <Link
              key={label}
              to={href}
              onClick={() => setIsOpen(false)}
              className="nav-link !rounded-xl !px-3 !py-2.5 !text-sm"
              data-active={location.pathname.startsWith(href)}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="h-px w-full bg-white/10" aria-hidden="true" />
        <div className="flex items-center justify-between px-1">
          <span className="text-sm text-muted-foreground">Theme</span>
          <ThemeSwitch value={currentTheme} onChange={setTheme} />
        </div>
      </div>
    </>
  );
};

export default Navbar;
