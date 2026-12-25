"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Award,
  Briefcase,
  Cpu,
  Download,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
} from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleOpenEvent = () => setOpen(true);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, []);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      if (href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
        window.open(href, href.startsWith("mailto:") ? "_self" : "_blank");
      } else if (href.startsWith("/#") && window.location.pathname === "/") {
        document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(href);
      }
    },
    [router]
  );

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Quick Navigation"
      description="Jump to sections, projects, or contact actions"
    >
      <CommandInput placeholder="Search sections, projects, or actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Sections">
          <CommandItem onSelect={() => go("/#work")}>
            <FolderGit2 /> Selected Work
          </CommandItem>
          <CommandItem onSelect={() => go("/#credentials")}>
            <Award /> Credentials &amp; Recognition
          </CommandItem>
          <CommandItem onSelect={() => go("/#about")}>
            <Cpu /> Capabilities &amp; Process
          </CommandItem>
          <CommandItem onSelect={() => go("/#journey")}>
            <Briefcase /> Experience &amp; Journey
          </CommandItem>
          <CommandItem onSelect={() => go("/#contact")}>
            <Mail /> Contact
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Case Studies & Reports">
          <CommandItem onSelect={() => go("/projects/ai-threat-detection")}>
            <FolderGit2 /> AI-based Unsupervised Threat Detection
          </CommandItem>
          <CommandItem onSelect={() => go("/projects/barracuda")}>
            <FolderGit2 /> Barracuda WAF Security Lab
          </CommandItem>
          <CommandItem onSelect={() => go("/projects/oracle-db-security")}>
            <FolderGit2 /> Oracle SQL Database Security
          </CommandItem>
          <CommandItem onSelect={() => go("/incident-report")}>
            <FileText /> Incident Triage Report Sample
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => go("/Pham-Minh-Tuan-CV.pdf")}>
            <Download /> Download CV (PDF)
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setOpen(false);
              window.dispatchEvent(new Event("open-chat-widget"));
            }}
          >
            <MessageSquare /> Ask AI Assistant
          </CommandItem>
          <CommandItem onSelect={() => go("mailto:tinyly90891@gmail.com")}>
            <Mail /> Email
            <CommandShortcut>tinyly90891@gmail.com</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => go("https://www.linkedin.com/in/tuan-pham-8abb3a335/")}>
            <Linkedin /> LinkedIn
          </CommandItem>
          <CommandItem onSelect={() => go("https://github.com/TuanSOC")}>
            <Github /> GitHub
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
