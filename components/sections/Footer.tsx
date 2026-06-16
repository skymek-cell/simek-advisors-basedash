const LINKEDIN_URL = "https://www.linkedin.com/in/[your-linkedin]"; // PLACEHOLDER

export function Footer() {
  return (
    <footer className="bg-bg-base border-t border-border-neutral">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/numari-mark.svg" alt="" className="w-8 h-8" aria-hidden />
              <span className="text-title-md text-text-primary">Numari</span>
            </div>
            <p className="mt-2 text-caption text-text-tertiary uppercase tracking-[0.4px]">
              Strategic finance for San Diego SMBs.
            </p>
          </div>
          <div className="text-body-md text-text-secondary space-y-1">
            <div>simekmatt@gmail.com</div>
            <div>(714) 457-5023</div>
            <div>San Diego, CA — remote-friendly</div>
          </div>
          <div className="text-body-md">
            <a href={LINKEDIN_URL} className="text-amber-300 hover:text-amber-100" target="_blank" rel="noopener noreferrer">
              LinkedIn →
            </a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border-neutral text-caption text-text-tertiary uppercase tracking-[0.4px]">
          © 2026 Numari. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
