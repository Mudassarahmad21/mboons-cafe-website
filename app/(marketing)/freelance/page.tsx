import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  developerProfile,
  featuredCaseStudy,
  freelanceServices,
  techStack,
  workProcess,
} from "@/content/freelance";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import studioDeskImage from "@/public/images/freelance/studio-desk.jpg";
import heroSpreadImage from "@/public/images/hero/hero-spread.jpg";
import malaiPizzaImage from "@/public/images/menu/malai-pizza.jpg";

export const metadata: Metadata = {
  title: "Freelance Services — Malik Mudassar Ahmad",
  description:
    "Frontend, React, Next.js, and MERN Stack development services by Malik Mudassar Ahmad — designer and developer of the MB'OONs web platform.",
};

export default function FreelancePage() {
  return (
    <article>
      {/* 1. Developer Hero */}
      <section className="site-container pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <TextReveal immediate>
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <Badge variant="blue">Available for Freelance Projects</Badge>
              <span className="text-brown-muted text-xs font-medium tracking-wider uppercase">
                Creator of MB&apos;OONs Web Experience
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl">
              {developerProfile.name}
            </h1>
            <p className="text-brown-muted mt-3 text-sm font-semibold tracking-[0.12em] uppercase sm:text-base">
              {developerProfile.role}
            </p>
            <p className="font-display mt-5 text-2xl leading-snug font-normal italic sm:text-3xl">
              {developerProfile.headline}
            </p>
            <p className="text-brown-muted mt-4 max-w-[54ch] text-base leading-relaxed">
              {developerProfile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="#inquiry" variant="primary" className="px-7">
                Start a Project
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button
                href={developerProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="dark"
                className="px-6"
              >
                <Github size={16} aria-hidden="true" />
                View GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              <Button
                href={developerProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                className="px-5"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </Button>
            </div>
          </TextReveal>

          <ImageReveal
            immediate
            className="border-border relative aspect-[4/3] rounded-3xl border shadow-[var(--shadow-2)]"
          >
            <Image
              src={studioDeskImage}
              alt="Developer studio desk with laptop displaying a warm cream and espresso editorial restaurant interface"
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>

      {/* 2. About the Developer */}
      <section className="bg-surface border-border border-y py-16 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="editorial-kicker text-brown-muted mb-3">
              About the Developer
            </p>
            <h2 className="font-display text-4xl leading-[1.03] font-medium sm:text-5xl">
              Self-taught craft across React, TypeScript &amp; the MERN stack.
            </h2>
          </Reveal>

          <Reveal
            delay={0.08}
            className="text-brown-muted space-y-5 text-base leading-relaxed sm:text-lg"
          >
            {developerProfile.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${developerProfile.email}`}
                className="border-border bg-surface-elevated hover:border-brown inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
              >
                <Mail size={15} aria-hidden="true" />
                {developerProfile.email}
              </a>
              <a
                href={`tel:${developerProfile.phone}`}
                className="border-border bg-surface-elevated hover:border-brown inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors"
              >
                <Phone size={15} aria-hidden="true" />
                {developerProfile.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Services */}
      <section className="site-container py-16 sm:py-24">
        <SectionHeading
          eyebrow="Freelance Capabilities"
          title="Services built for businesses &amp; founders."
          description="End-to-end frontend engineering, visual redesigns, and full-stack MERN solutions tailored to real commercial requirements."
        />

        <Reveal
          staggerSelector="[data-service]"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {freelanceServices.map((service, index) => (
            <div
              key={service.title}
              data-service
              className="bg-surface-elevated border-border hover:border-baby-blue-deep flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:shadow-[var(--shadow-1)]"
            >
              <div>
                <span className="text-baby-blue-deep font-display text-2xl font-semibold">
                  0{index + 1}
                </span>
                <h3 className="font-display mt-2 text-2xl font-medium">
                  {service.title}
                </h3>
                <p className="text-brown-muted mt-2.5 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 4. Technology Stack */}
      <section className="bg-brown text-cream py-16 sm:py-24">
        <div className="site-container">
          <SectionHeading
            dark
            eyebrow="Technical Toolkit"
            title="Core technologies I ship with."
            description="Proven modern web foundations paired with strict type safety, responsive CSS architecture, and full-stack JavaScript."
          />

          <Reveal
            staggerSelector="[data-tech]"
            className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {techStack.map((tech) => (
              <div
                key={tech.name}
                data-tech
                className="bg-brown-deep border-border-dark hover:border-baby-blue rounded-2xl border p-4 transition-colors"
              >
                <p className="text-baby-blue text-[11px] font-semibold tracking-wider uppercase">
                  {tech.group}
                </p>
                <p className="font-display mt-1.5 text-xl font-medium">
                  {tech.name}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Featured Project: MB'OONs */}
      <section className="site-container py-16 sm:py-24">
        <div className="bg-surface border-border overflow-hidden rounded-[2rem] border p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <Badge variant="blue">{featuredCaseStudy.subtitle}</Badge>
              <h2 className="font-display mt-4 text-4xl font-medium sm:text-5xl">
                {featuredCaseStudy.title}
              </h2>
              <p className="text-brown-muted mt-4 leading-relaxed">
                {featuredCaseStudy.overview}
              </p>

              <ul className="mt-6 grid gap-2.5 text-sm">
                {featuredCaseStudy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      aria-hidden="true"
                      className="text-baby-blue-deep mt-0.5 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredCaseStudy.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="bg-cream">
                    <Code2 size={12} aria-hidden="true" />
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/" variant="dark">
                  Explore Live Demo Site
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
                <Link href="/menu" className="btn btn-ghost px-5">
                  Inspect Menu UX
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border-border relative aspect-[16/10] overflow-hidden rounded-2xl border">
                <Image
                  src={heroSpreadImage}
                  alt="MB'OONs hero photography showcase"
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div className="border-border relative aspect-[16/9] overflow-hidden rounded-2xl border">
                <Image
                  src={malaiPizzaImage}
                  alt="MB'OONs menu showcase photography"
                  fill
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Work Process */}
      <section className="bg-surface border-border border-y py-16 sm:py-24">
        <div className="site-container">
          <SectionHeading
            eyebrow="Workflow"
            title="How every project moves from idea to launch."
          />

          <Reveal
            staggerSelector="[data-step]"
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {workProcess.map((item) => (
              <div
                key={item.step}
                data-step
                className="bg-surface-elevated border-border rounded-2xl border p-6"
              >
                <span className="bg-baby-blue/35 text-brown inline-flex rounded-full px-3 py-1 text-xs font-semibold">
                  Step {item.step}
                </span>
                <h3 className="font-display mt-4 text-2xl font-medium">
                  {item.title}
                </h3>
                <p className="text-brown-muted mt-2 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. Contact & Project Inquiry + 8. Final CTA */}
      <section id="inquiry" className="site-container py-16 sm:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal className="bg-brown text-cream rounded-3xl p-7 sm:p-10">
            <p className="editorial-kicker text-baby-blue mb-3">
              Let&apos;s Build Together
            </p>
            <h2 className="font-display text-4xl font-medium sm:text-5xl">
              Have a website or web app in mind?
            </h2>
            <p className="text-cream-muted mt-4 leading-relaxed">
              Whether you run a restaurant, need a React/Next.js frontend, or
              want a custom MERN application, reach out to discuss scope,
              timeline, and goals.
            </p>

            <div className="border-border-dark mt-7 grid gap-3 border-t pt-6 text-sm">
              <a
                href={developerProfile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={16} aria-hidden="true" />
                  Chat on WhatsApp ({developerProfile.phone})
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${developerProfile.email}`}
                className="btn btn-ghost-light w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail size={16} aria-hidden="true" />
                  {developerProfile.email}
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={developerProfile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light text-xs"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={developerProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light text-xs"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="bg-surface border-border rounded-3xl border p-6 sm:p-10">
            <p className="editorial-kicker text-brown-muted mb-2">
              Project Brief
            </p>
            <h3 className="font-display mb-2 text-3xl font-medium">
              Send a Project Inquiry
            </h3>
            <p className="text-brown-muted mb-6 text-sm">
              Share your requirements below and I will get back to you promptly.
            </p>
            <ContactForm mode="freelance" />
          </Reveal>
        </div>
      </section>
    </article>
  );
}
