"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, FileText, Briefcase, Building2, BookOpen, Users, Sparkles } from "lucide-react";

type CommandItem = {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  keywords: string[];
};

const commands: CommandItem[] = [
  { id: "platforms", label: "Platforms", href: "/platforms", icon: Sparkles, category: "Navigation", keywords: ["platforms", "products", "solutions"] },
  { id: "blog", label: "Blog", href: "/blog", icon: FileText, category: "Content", keywords: ["blog", "articles", "posts", "news"] },
  { id: "careers", label: "Careers", href: "/careers", icon: Briefcase, category: "Company", keywords: ["careers", "jobs", "hiring", "work"] },
  { id: "investors", label: "Investors", href: "/investors", icon: Building2, category: "Company", keywords: ["investors", "investment", "funding"] },
  { id: "research", label: "Research", href: "/research", icon: BookOpen, category: "Content", keywords: ["research", "innovation", "development"] },
  { id: "about", label: "About", href: "/about", icon: Users, category: "Company", keywords: ["about", "company", "team"] },
];

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filteredCommands = search
    ? commands.filter(
        (cmd) =>
          cmd.label.toLowerCase().includes(search.toLowerCase()) ||
          cmd.keywords.some((kw) => kw.toLowerCase().includes(search.toLowerCase()))
      )
    : commands;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setSearch("");
        setSelectedIndex(0);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) => (prev < filteredCommands.length - 1 ? prev + 1 : 0));
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredCommands.length - 1));
        }
        if (e.key === "Enter" && filteredCommands[selectedIndex]) {
          e.preventDefault();
          router.push(filteredCommands[selectedIndex].href);
          setIsOpen(false);
          setSearch("");
          setSelectedIndex(0);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, selectedIndex, filteredCommands, router]);

  const handleSelect = (href: string) => {
    router.push(href);
    setIsOpen(false);
    setSearch("");
    setSelectedIndex(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed left-1/2 top-1/4 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2"
          >
            <div className="mx-4 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-2xl">
              <div className="flex items-center gap-3 border-b border-border/70 px-4 py-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  ref={inputRef}
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Search platforms, blog, careers..."
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                  aria-label="Command palette search"
                />
                <kbd className="hidden rounded border border-border/70 bg-background px-2 py-1 text-xs text-muted-foreground sm:inline-block">
                  ESC
                </kbd>
              </div>

              <div className="max-h-96 overflow-y-auto p-2">
                {filteredCommands.length > 0 ? (
                  <div className="space-y-1">
                    {filteredCommands.map((cmd, index) => {
                      const Icon = cmd.icon;
                      return (
                        <motion.button
                          key={cmd.id}
                          onClick={() => handleSelect(cmd.href)}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            index === selectedIndex
                              ? "bg-muted text-foreground"
                              : "text-muted-foreground hover:bg-muted/50"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{cmd.label}</div>
                            <div className="text-xs text-muted-foreground">{cmd.category}</div>
                          </div>
                          <ArrowRight className="h-4 w-4 opacity-50" />
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No results found
                  </div>
                )}
              </div>

              <div className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Navigate with ↑↓</span>
                  <span>Select with Enter</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

