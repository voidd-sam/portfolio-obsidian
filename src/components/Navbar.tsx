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
    <TabsList className="flex shrink-0 gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
      {themes.map(({ theme, icon: Icon }) => (
        <TabsTrigger
          key={theme}
          value={theme}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent text-muted-foreground transition-colors duration-180 hover:text-foreground data-[state=active]:bg-white/10 data-[state=active]:text-foreground! data-[state=active]:shadow-none dark:data-[state=active]:bg-white/10 dark:data-[state=active]:border-transparent"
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
      {/* Main Navbar */}
      <nav className="nav-glass fixed left-1/2 top-7 z-50 flex h-[72px] w-[min(420px,calc(100%-24px))] -translate-x-1/2 items-center px-5 sm:px-6 md:w-max md:max-w-[calc(100vw-32px)]">
        <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start md:gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="shrink-0 whitespace-nowrap text-lg font-normal text-foreground transition-opacity hover:opacity-80 sm:text-xl"
            style={{ fontFamily: "Amsterdam Handwriting" }}
          >
            @Sameerkhan
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden shrink-0 items-center gap-1 md:flex">
            {navItems.map(({ href, label }) => (
              <Link
                key={label}
                to={href}
                className="nav-link whitespace-nowrap"
                data-active={location.pathname.startsWith(href)}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div
            className="hidden h-5 w-px shrink-0 bg-white/12 md:block"
            aria-hidden="true"
          />

          {/* Theme Switcher - INSIDE MAIN NAVBAR */}
          <div className="hidden shrink-0 items-center md:flex">
            <ThemeSwitch value={currentTheme} onChange={setTheme} />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-180 hover:bg-white/[0.06] hover:text-foreground md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <Menu
              className={`absolute transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
              size={20}
            />
            <X
              className={`absolute transition-opacity duration-200 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
              size={20}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`nav-glass fixed left-1/2 top-[108px] z-50 flex w-[min(460px,calc(100%-24px))] -translate-x-1/2 origin-top flex-col gap-3 rounded-3xl p-4 transition-all duration-200 md:hidden ${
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
