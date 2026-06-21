"use client";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { usePortfolio, type AccentTheme, type Mode } from "@/lib/portfolio-providers";
import { PROFILE } from "@/lib/portfolio-data";
import { Github, Linkedin, Mail, FileDown, Home, User, Briefcase, Palette, ToggleLeft } from "lucide-react";

export function CommandPalette() {
  const { commandOpen, setCommandOpen, setTheme, setMode } = usePortfolio();

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setCommandOpen(false);
  };
  const open = (url: string) => {
    window.open(url, "_blank");
    setCommandOpen(false);
  };
  const theme = (t: AccentTheme) => {
    setTheme(t);
    setCommandOpen(false);
  };
  const mode = (m: Mode) => {
    setMode(m);
    setCommandOpen(false);
  };

  return (
    <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
      <CommandInput placeholder="Search · navigate · switch mode…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Navigate">
          <CommandItem onSelect={() => go("home")}><Home className="mr-2 size-4" /> Home</CommandItem>
          <CommandItem onSelect={() => go("about")}><User className="mr-2 size-4" /> About</CommandItem>
          <CommandItem onSelect={() => go("skills")}><User className="mr-2 size-4" /> Skills</CommandItem>
          <CommandItem onSelect={() => go("projects")}><Briefcase className="mr-2 size-4" /> Projects</CommandItem>
          <CommandItem onSelect={() => go("github")}><Github className="mr-2 size-4" /> GitHub Showcase</CommandItem>
          <CommandItem onSelect={() => go("contact")}><Mail className="mr-2 size-4" /> Contact</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          <CommandItem onSelect={() => open(PROFILE.resumeUrl)}><FileDown className="mr-2 size-4" /> Open Resume</CommandItem>
          <CommandItem onSelect={() => open(PROFILE.github)}><Github className="mr-2 size-4" /> GitHub Profile</CommandItem>
          <CommandItem onSelect={() => open(PROFILE.linkedin)}><Linkedin className="mr-2 size-4" /> LinkedIn</CommandItem>
          <CommandItem onSelect={() => open(`mailto:${PROFILE.email}`)}><Mail className="mr-2 size-4" /> Email Shivam</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Mode">
          <CommandItem onSelect={() => mode("recruiter")}><ToggleLeft className="mr-2 size-4" /> Recruiter Mode</CommandItem>
          <CommandItem onSelect={() => mode("developer")}><ToggleLeft className="mr-2 size-4" /> Developer Mode</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Theme">
          <CommandItem onSelect={() => theme("midnight")}><Palette className="mr-2 size-4" /> Midnight</CommandItem>
          <CommandItem onSelect={() => theme("cyber")}><Palette className="mr-2 size-4" /> Cyber Blue</CommandItem>
          <CommandItem onSelect={() => theme("royal")}><Palette className="mr-2 size-4" /> Royal Purple</CommandItem>
          <CommandItem onSelect={() => theme("neon")}><Palette className="mr-2 size-4" /> Neon Green</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
