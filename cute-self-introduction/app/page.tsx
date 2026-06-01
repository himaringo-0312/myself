"use client"

import { FloatingParticles } from "@/components/floating-particles"
import { GlassCard } from "@/components/glass-card"
import { SkillTag } from "@/components/skill-tag"
import { AnimatedText } from "@/components/animated-text"
import { Heart, Sparkles, Star, Music, Coffee, Camera, Book, Palette, Cat, Mail, Twitter, Github, ArrowDown } from "lucide-react"

export default function HomePage() {
  const skills = [
    { name: "React", variant: "primary" as const },
    { name: "TypeScript", variant: "secondary" as const },
    { name: "Next.js", variant: "accent" as const },
    { name: "Tailwind CSS", variant: "primary" as const },
    { name: "Figma", variant: "secondary" as const },
    { name: "UI/UX Design", variant: "accent" as const },
  ]

  const hobbies = [
    { icon: Music, label: "Music", color: "text-primary" },
    { icon: Coffee, label: "Cafe", color: "text-secondary-foreground" },
    { icon: Camera, label: "Photo", color: "text-accent-foreground" },
    { icon: Book, label: "Books", color: "text-primary" },
    { icon: Palette, label: "Art", color: "text-secondary-foreground" },
    { icon: Cat, label: "Cats", color: "text-accent-foreground" },
  ]

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-secondary/30 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-10 w-64 h-64 bg-pink-200/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-1/3 left-1/4 w-56 h-56 bg-purple-200/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "4s" }} />
      </div>

      {/* Cute decorative flowers - top left */}
      <div className="fixed top-8 left-8 pointer-events-none z-0">
        <svg width="120" height="120" viewBox="0 0 100 100" className="opacity-30">
          <defs>
            <linearGradient id="flower-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.88 0.12 340)" />
              <stop offset="100%" stopColor="oklch(0.92 0.08 320)" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="25" rx="12" ry="18" fill="url(#flower-grad-1)"/>
          <ellipse cx="50" cy="75" rx="12" ry="18" fill="url(#flower-grad-1)"/>
          <ellipse cx="25" cy="50" rx="18" ry="12" fill="url(#flower-grad-1)"/>
          <ellipse cx="75" cy="50" rx="18" ry="12" fill="url(#flower-grad-1)"/>
          <ellipse cx="30" cy="30" rx="12" ry="16" transform="rotate(-45 30 30)" fill="url(#flower-grad-1)"/>
          <ellipse cx="70" cy="30" rx="12" ry="16" transform="rotate(45 70 30)" fill="url(#flower-grad-1)"/>
          <ellipse cx="30" cy="70" rx="12" ry="16" transform="rotate(45 30 70)" fill="url(#flower-grad-1)"/>
          <ellipse cx="70" cy="70" rx="12" ry="16" transform="rotate(-45 70 70)" fill="url(#flower-grad-1)"/>
          <circle cx="50" cy="50" r="14" fill="oklch(0.95 0.08 80)"/>
        </svg>
      </div>

      {/* Cute decorative flowers - top right */}
      <div className="fixed top-12 right-12 pointer-events-none z-0">
        <svg width="90" height="90" viewBox="0 0 100 100" className="opacity-25">
          <defs>
            <linearGradient id="flower-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.9 0.08 280)" />
              <stop offset="100%" stopColor="oklch(0.85 0.1 300)" />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="25" rx="10" ry="15" fill="url(#flower-grad-2)"/>
          <ellipse cx="50" cy="75" rx="10" ry="15" fill="url(#flower-grad-2)"/>
          <ellipse cx="25" cy="50" rx="15" ry="10" fill="url(#flower-grad-2)"/>
          <ellipse cx="75" cy="50" rx="15" ry="10" fill="url(#flower-grad-2)"/>
          <circle cx="50" cy="50" r="12" fill="oklch(0.95 0.06 200)"/>
        </svg>
      </div>

      {/* Floating cloud decoration */}
      <div className="fixed top-1/4 right-16 animate-pulse-soft pointer-events-none z-0" style={{ animationDelay: "0.5s" }}>
        <svg width="100" height="60" viewBox="0 0 80 50" className="opacity-20">
          <defs>
            <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.98 0.02 280)" />
              <stop offset="100%" stopColor="oklch(0.92 0.04 300)" />
            </linearGradient>
          </defs>
          <ellipse cx="25" cy="35" rx="18" ry="12" fill="url(#cloud-grad)"/>
          <ellipse cx="55" cy="35" rx="18" ry="12" fill="url(#cloud-grad)"/>
          <ellipse cx="40" cy="28" rx="22" ry="16" fill="url(#cloud-grad)"/>
          <ellipse cx="20" cy="28" rx="12" ry="10" fill="url(#cloud-grad)"/>
          <ellipse cx="60" cy="28" rx="12" ry="10" fill="url(#cloud-grad)"/>
        </svg>
      </div>

      {/* Butterfly decoration */}
      <div className="fixed top-20 left-1/4 animate-wiggle pointer-events-none z-0">
        <svg width="60" height="50" viewBox="0 0 50 40" className="opacity-25">
          <defs>
            <linearGradient id="butterfly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.85 0.12 340)" />
              <stop offset="100%" stopColor="oklch(0.88 0.1 280)" />
            </linearGradient>
          </defs>
          <ellipse cx="15" cy="14" rx="12" ry="10" fill="url(#butterfly-grad)"/>
          <ellipse cx="35" cy="14" rx="12" ry="10" fill="url(#butterfly-grad)"/>
          <ellipse cx="15" cy="28" rx="9" ry="8" fill="url(#butterfly-grad)" opacity="0.8"/>
          <ellipse cx="35" cy="28" rx="9" ry="8" fill="url(#butterfly-grad)" opacity="0.8"/>
          <ellipse cx="25" cy="20" rx="2" ry="12" fill="oklch(0.7 0.1 340)"/>
        </svg>
      </div>

      {/* Large decorative hearts */}
      <div className="fixed top-1/3 left-8 text-pink-200/20 animate-pulse-soft pointer-events-none z-0">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <div className="fixed bottom-1/4 right-12 text-rose-200/20 animate-pulse-soft pointer-events-none z-0" style={{ animationDelay: "1.5s" }}>
        <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      {/* Star decorations */}
      <div className="fixed bottom-1/3 left-16 animate-sparkle pointer-events-none z-0">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="oklch(0.9 0.1 80)" className="opacity-30">
          <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6-6.3 4.6 2.3-7.2-6-4.4h7.6L12 2z"/>
        </svg>
      </div>
      <div className="fixed top-1/2 right-8 animate-sparkle pointer-events-none z-0" style={{ animationDelay: "1s" }}>
        <svg width="35" height="35" viewBox="0 0 24 24" fill="oklch(0.88 0.08 280)" className="opacity-25">
          <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6-6.3 4.6 2.3-7.2-6-4.4h7.6L12 2z"/>
        </svg>
      </div>

      {/* Cherry blossom petals */}
      <div className="fixed bottom-20 left-1/3 animate-pulse-soft pointer-events-none z-0" style={{ animationDelay: "2s" }}>
        <svg width="70" height="70" viewBox="0 0 60 60" className="opacity-20">
          <defs>
            <linearGradient id="petal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.92 0.1 340)" />
              <stop offset="100%" stopColor="oklch(0.88 0.12 350)" />
            </linearGradient>
          </defs>
          <ellipse cx="30" cy="15" rx="8" ry="12" fill="url(#petal-grad)"/>
          <ellipse cx="45" cy="25" rx="8" ry="12" transform="rotate(72 45 25)" fill="url(#petal-grad)"/>
          <ellipse cx="40" cy="42" rx="8" ry="12" transform="rotate(144 40 42)" fill="url(#petal-grad)"/>
          <ellipse cx="20" cy="42" rx="8" ry="12" transform="rotate(-144 20 42)" fill="url(#petal-grad)"/>
          <ellipse cx="15" cy="25" rx="8" ry="12" transform="rotate(-72 15 25)" fill="url(#petal-grad)"/>
          <circle cx="30" cy="30" r="6" fill="oklch(0.95 0.06 80)"/>
        </svg>
      </div>
      
      {/* Moon decoration */}
      <div className="fixed bottom-40 right-1/4 animate-pulse-soft pointer-events-none z-0" style={{ animationDelay: "3s" }}>
        <svg width="50" height="50" viewBox="0 0 24 24" fill="oklch(0.95 0.08 80)" className="opacity-20">
          <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
        </svg>
      </div>

      <FloatingParticles />
      
      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        <div className="text-center space-y-8 max-w-2xl">
          {/* Avatar */}
          <div className="relative inline-block animate-bounce-in">
            <div className="relative">
              <div className="w-44 h-44 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-1 shadow-2xl shadow-primary/30 animate-gradient">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                  <span className="text-8xl select-none">&#128571;</span>
                </div>
              </div>
              {/* Decorations */}
              <div className="absolute -top-3 -right-3 animate-wiggle">
                <div className="w-10 h-10 rounded-full bg-accent/80 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5 h-5 text-accent-foreground" />
                </div>
              </div>
              <div className="absolute -bottom-2 -left-2 animate-wiggle" style={{ animationDelay: "0.5s" }}>
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg">
                  <Heart className="w-4 h-4 text-primary-foreground fill-current" />
                </div>
              </div>
              <div className="absolute top-1/2 -right-4 animate-sparkle">
                <Star className="w-5 h-5 text-secondary-foreground fill-current" />
              </div>
              {/* Cute flower decoration on avatar */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 animate-wiggle" style={{ animationDelay: "0.3s" }}>
                <svg width="50" height="50" viewBox="0 0 50 50" className="drop-shadow-md">
                  <defs>
                    <linearGradient id="avatar-flower" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.88 0.14 340)" />
                      <stop offset="100%" stopColor="oklch(0.92 0.1 320)" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="25" cy="12" rx="7" ry="10" fill="url(#avatar-flower)"/>
                  <ellipse cx="25" cy="38" rx="7" ry="10" fill="url(#avatar-flower)"/>
                  <ellipse cx="12" cy="25" rx="10" ry="7" fill="url(#avatar-flower)"/>
                  <ellipse cx="38" cy="25" rx="10" ry="7" fill="url(#avatar-flower)"/>
                  <ellipse cx="14" cy="14" rx="7" ry="9" transform="rotate(-45 14 14)" fill="url(#avatar-flower)"/>
                  <ellipse cx="36" cy="14" rx="7" ry="9" transform="rotate(45 36 14)" fill="url(#avatar-flower)"/>
                  <ellipse cx="14" cy="36" rx="7" ry="9" transform="rotate(45 14 36)" fill="url(#avatar-flower)"/>
                  <ellipse cx="36" cy="36" rx="7" ry="9" transform="rotate(-45 36 36)" fill="url(#avatar-flower)"/>
                  <circle cx="25" cy="25" r="8" fill="oklch(0.95 0.1 80)"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-3">
            <p className="text-lg text-muted-foreground animate-bounce-in" style={{ animationDelay: "200ms" }}>
              <AnimatedText text="Hello! I&apos;m" delay={400} />
            </p>
            <h1 className="text-6xl md:text-7xl font-extrabold animate-bounce-in text-gradient" style={{ animationDelay: "300ms" }}>
              Sakura
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground font-medium animate-bounce-in leading-relaxed" style={{ animationDelay: "400ms" }}>
            Creative Developer who loves
            <br />
            <span className="text-primary font-bold">beautiful things</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 animate-bounce-in" style={{ animationDelay: "500ms" }}>
            <a 
              href="#about"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-bold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-5 h-5" />
              About Me
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border border-primary/30 text-foreground font-bold hover:bg-primary/10 hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Contact
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 animate-bounce">
          <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <span className="text-sm font-medium">Scroll</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-4 py-24 md:py-32">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground inline-flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-accent animate-wiggle" />
              <span className="text-gradient">About Me</span>
              <Sparkles className="w-8 h-8 text-accent animate-wiggle" style={{ animationDelay: "0.5s" }} />
            </h2>
            <p className="text-muted-foreground">Get to know me better</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard delay={100}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Introduction</h3>
              </div>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hi there! Nice to meet you.
                </p>
                <p>
                  I&apos;m a web developer who specializes in creating 
                  beautiful and user-friendly interfaces.
                </p>
                <p>
                  Every day, I work on crafting products that make 
                  users smile, powered by coffee and creativity.
                </p>
              </div>
            </GlassCard>

            <GlassCard delay={200}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-secondary/40 flex items-center justify-center">
                  <Star className="w-5 h-5 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Favorites</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {hobbies.map((hobby, index) => (
                  <div 
                    key={hobby.label}
                    className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer animate-bounce-in hover:scale-105"
                    style={{ animationDelay: `${300 + index * 80}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-background/80 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                      <hobby.icon className={`w-6 h-6 ${hobby.color}`} />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{hobby.label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative z-10 px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground inline-flex items-center gap-3">
              <Palette className="w-8 h-8 text-primary animate-wiggle" />
              <span className="text-gradient">Skills</span>
              <Palette className="w-8 h-8 text-primary animate-wiggle" style={{ animationDelay: "0.5s" }} />
            </h2>
            <p className="text-muted-foreground">Technologies I work with</p>
          </div>

          <GlassCard delay={100} className="text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {skills.map((skill, index) => (
                <SkillTag
                  key={skill.name}
                  skill={skill.name}
                  variant={skill.variant}
                  delay={200 + index * 80}
                />
              ))}
            </div>
            <p className="text-muted-foreground text-sm">
              Click a skill to highlight it
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 px-4 py-24 md:py-32">
        <div className="max-w-2xl mx-auto text-center">
          <div className="space-y-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground inline-flex items-center gap-3">
              <Mail className="w-8 h-8 text-accent animate-wiggle" />
              <span className="text-gradient">Let&apos;s Talk</span>
              <Mail className="w-8 h-8 text-accent animate-wiggle" style={{ animationDelay: "0.5s" }} />
            </h2>
            <p className="text-muted-foreground">Feel free to reach out</p>
          </div>

          <GlassCard delay={100}>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              For work inquiries, questions, or just to say hi,
              <br />
              don&apos;t hesitate to contact me!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="mailto:hello@example.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all"
              >
                <Mail className="w-5 h-5" />
                Email
              </a>
              <a 
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary/50 text-secondary-foreground font-semibold hover:bg-secondary/70 hover:scale-105 transition-all"
              >
                <Twitter className="w-5 h-5" />
                Twitter
              </a>
              <a 
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/30 text-accent-foreground font-semibold hover:bg-accent/50 hover:scale-105 transition-all"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center">
        <div className="space-y-3">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
            Made with 
            <Heart className="w-4 h-4 text-primary fill-current animate-pulse" /> 
            by Sakura
          </p>
          <p className="text-muted-foreground/50 text-xs">
            2024 All rights reserved
          </p>
        </div>
      </footer>
    </main>
  )
}
