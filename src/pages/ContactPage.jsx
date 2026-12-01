import { useRef, useState } from 'react';
import PageTitle from '../components/PageTitle';
import { aboutDetails, profile } from '../data/data';

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#944367]';

export default function ContactPage() {
  const [notice, setNotice] = useState('');
  const emailRef = useRef(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice('Email address copied.');
    } catch {
      const selection = window.getSelection();
      if (selection && emailRef.current) {
        const range = document.createRange();
        range.selectNodeContents(emailRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setNotice('Select and copy the email address above.');
    }
  }

  return (
    <section className="bg-[#fff8fa] py-10 text-[#2d2229] sm:py-14 md:py-16">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <PageTitle
              eyebrow="Contact"
              title="Get in touch."
              description={profile.availability}
            />

            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#80576b]">
              Availability
            </p>
            <p className="mt-2 text-lg font-medium text-[#2d2229] sm:text-xl">
              {aboutDetails.availability}
            </p>

            <p className="mt-5 max-w-lg leading-7 text-[#5e4d56]">
              Hiring for a full-stack or React role? Send me the role details
              and the product your team is building.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-[#ead6de] bg-white p-6 shadow-[0_20px_60px_-32px_rgba(91,54,71,0.35)] md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#80576b]">
              Direct email
            </p>

            <a
              ref={emailRef}
              href={`mailto:${profile.email}`}
              className={`mt-3 block break-all text-xl font-medium tracking-tight text-[#2d2229] hover:underline sm:text-2xl ${focusRing}`}
            >
              {profile.email}
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className={`inline-flex items-center justify-center rounded-full bg-[#352730] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#643d50] ${focusRing}`}
              >
                Email me ↗
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className={`inline-flex items-center justify-center rounded-full border border-[#dcc9d1] bg-white px-5 py-3 text-sm font-medium text-[#352730] transition-colors hover:border-[#ac5378] hover:bg-[#fff4f8] ${focusRing}`}
              >
                Copy email
              </button>
            </div>

            <p role="status" className="mt-3 min-h-5 text-sm text-[#80576b]">
              {notice}
            </p>

            <div className="mt-4 divide-y divide-[#eee3e7] border-t border-[#eee3e7]">
              {profile.contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  download={link.download}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className={`flex items-center justify-between py-3.5 text-sm font-medium text-[#4a3942] hover:text-[#8d3c60] hover:underline ${focusRing}`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">
                    {link.download ? '↓' : link.external ? '↗' : ''}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
