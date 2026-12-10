"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-4 section-pb max-w-[1440px] mx-auto px-4 m:px-8 grid grid-cols-1 l:grid-cols-[minmax(0,28rem)_1fr] gap-12 l:gap-20 items-start"
    >
      <div>
        <h2 className="text-h2-side uppercase text-[#15111f] mb-5">
          START A NEW
          <br />
          BUILD
        </h2>
        <p className="text-lead text-[#15111f]/80 max-w-[380px] mb-10">
          Want to collaborate on a Next.js platform, AI assistant, WebRTC app,
          or ESP32 prototype? Drop a note or check out my code.
        </p>

        <dl className="space-y-6">
          <div>
            <dt className="ui-label text-[#15111f]/65 mb-1">WEBSITE</dt>
            <dd className="text-lead font-medium">
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e14b3b] transition-colors"
              >
                shaizan.runs-on.dev
              </a>
            </dd>
          </div>

          <div>
            <dt className="ui-label text-[#15111f]/65 mb-1">GITHUB</dt>
            <dd className="text-lead font-medium">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e14b3b] transition-colors"
              >
                github.com/{PROFILE.githubHandle}
              </a>
            </dd>
          </div>

          <div>
            <dt className="ui-label text-[#15111f]/65 mb-1">ROLE</dt>
            <dd className="text-lead font-medium flex items-center gap-2.5">
              <span
                className="size-2.5 bg-[#74c48c] inline-block shrink-0"
                aria-hidden="true"
              />
              <span>{PROFILE.clubRole}</span>
            </dd>
          </div>

          <div>
            <dt className="ui-label text-[#15111f]/65 mb-1">BASED IN</dt>
            <dd className="text-lead font-medium text-[#15111f]/90">
              {PROFILE.location}
            </dd>
          </div>
        </dl>
      </div>

      <div className="bg-[#f3dfbc] px-box p-5 m:p-8">
        <ContactForm idPrefix="section" />
      </div>
    </section>
  );
}
