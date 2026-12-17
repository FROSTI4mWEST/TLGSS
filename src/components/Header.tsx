import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { LOGO_URL, SERVICES, COMPANY_INFO } from '../data/securityData';
import type { AppRoute } from '../utils/routing';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<'services' | 'about' | 'contact' | null>(null);
  const [desktopDropdown, setDesktopDropdown] = useState<'services' | 'about' | 'contact' | null>(null);
  const dropdownCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (dropdownCloseTimer.current) clearTimeout(dropdownCloseTimer.current);
    };
  }, []);

  const openDesktopDropdown = (menu: 'services' | 'about' | 'contact') => {
    if (dropdownCloseTimer.current) clearTimeout(dropdownCloseTimer.current);
    setDesktopDropdown(menu);
  };

  const scheduleDesktopDropdownClose = () => {
    if (dropdownCloseTimer.current) clearTimeout(dropdownCloseTimer.current);
    dropdownCloseTimer.current = setTimeout(() => setDesktopDropdown(null), 180);
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    setExpandedMenu(null);
    setDesktopDropdown(null);
    onNavigate(path);
  };

  const servicesActive = currentRoute.page === 'services';
  const aboutActive =
    currentRoute.page === 'about' ||
    currentRoute.page === 'blogs' ||
    currentRoute.page === 'events' ||
    currentRoute.page === 'gallery' ||
    currentRoute.page === 'news';
  const contactActive = currentRoute.page === 'contact' || currentRoute.page === 'faqs';

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F8FAF8] border-b border-zinc-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-5">
          {/* Zone 1: Company Logo Mark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="TLG Security Service Home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D4423]"
          >
            <img
              src={LOGO_URL}
              alt="TLG SS - TLG Security Service"
              className="h-11 sm:h-12 md:h-[52px] w-auto object-contain shrink-0 mix-blend-multiply"
            />
          </a>

          {/* Zone 2 & 3: Right-Aligned Clean Single-Line Nav Links + REQUEST SERVICE CTA */}
          <div className="flex items-center gap-3 lg:gap-6 shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-3 lg:gap-5 text-[13px] font-medium text-[#1B241E]"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  currentRoute.page === 'home'
                    ? 'text-[#0D4423] font-semibold border-[#B58B2A]'
                    : 'border-transparent hover:text-[#0D4423] hover:border-[#B58B2A]/60'
                }`}
              >
                Home
              </a>

              <DropdownMenu
                open={desktopDropdown === 'services'}
                onOpenChange={(open) => open ? openDesktopDropdown('services') : setDesktopDropdown(null)}
              >
                <DropdownMenuTrigger
                  onMouseEnter={() => openDesktopDropdown('services')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      className={`h-auto gap-1 rounded-none border-b-2 bg-transparent px-0 py-1 text-[13px] font-medium shadow-none hover:bg-transparent aria-expanded:bg-transparent ${
                        servicesActive
                          ? 'text-[#0D4423] font-semibold border-[#B58B2A]'
                          : 'border-transparent text-[#1B241E] hover:text-[#0D4423] hover:border-[#B58B2A]/60'
                      }`}
                    />
                  }
                >
                  Services
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  onMouseEnter={() => openDesktopDropdown('services')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  className="min-w-60 rounded-none border-zinc-200"
                >
                  {SERVICES.map((service) => (
                    <DropdownMenuItem
                      key={service.slug}
                      render={
                        <a
                          href={`/services/${service.slug}`}
                          onClick={(e) => handleLinkClick(e, `/services/${service.slug}`)}
                        />
                      }
                      className="cursor-pointer rounded-none py-2"
                    >
                      {service.title}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu
                open={desktopDropdown === 'about'}
                onOpenChange={(open) => open ? openDesktopDropdown('about') : setDesktopDropdown(null)}
              >
                <DropdownMenuTrigger
                  onMouseEnter={() => openDesktopDropdown('about')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      className={`h-auto gap-1 rounded-none border-b-2 bg-transparent px-0 py-1 text-[13px] font-medium shadow-none hover:bg-transparent aria-expanded:bg-transparent ${
                        aboutActive
                          ? 'text-[#0D4423] font-semibold border-[#B58B2A]'
                          : 'border-transparent text-[#1B241E] hover:text-[#0D4423] hover:border-[#B58B2A]/60'
                      }`}
                    />
                  }
                >
                  About Us
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  onMouseEnter={() => openDesktopDropdown('about')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  className="min-w-48 rounded-none border-zinc-200"
                >
                  {[
                    { label: 'About TLG', path: '/about' },
                    { label: 'Gallery', path: '/gallery' },
                    { label: 'News', path: '/news' },
                    { label: 'Events', path: '/events' },
                  ].map((item) => (
                    <DropdownMenuItem
                      key={item.path}
                      render={<a href={item.path} onClick={(e) => handleLinkClick(e, item.path)} />}
                      className="cursor-pointer rounded-none py-2"
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu
                open={desktopDropdown === 'contact'}
                onOpenChange={(open) => open ? openDesktopDropdown('contact') : setDesktopDropdown(null)}
              >
                <DropdownMenuTrigger
                  onMouseEnter={() => openDesktopDropdown('contact')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      className={`h-auto gap-1 rounded-none border-b-2 bg-transparent px-0 py-1 text-[13px] font-medium shadow-none hover:bg-transparent aria-expanded:bg-transparent ${
                        contactActive
                          ? 'text-[#0D4423] font-semibold border-[#B58B2A]'
                          : 'border-transparent text-[#1B241E] hover:text-[#0D4423] hover:border-[#B58B2A]/60'
                      }`}
                    />
                  }
                >
                  Contact Us
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  onMouseEnter={() => openDesktopDropdown('contact')}
                  onMouseLeave={scheduleDesktopDropdownClose}
                  className="min-w-56 rounded-none border-zinc-200"
                >
                  <DropdownMenuItem
                    render={<a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} />}
                    className="cursor-pointer rounded-none py-2"
                  >
                    Request Service
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={<a href="/faqs" onClick={(e) => handleLinkClick(e, '/faqs')} />}
                    className="cursor-pointer rounded-none py-2"
                  >
                    FAQs
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    render={<a href={`tel:${COMPANY_INFO.dispatch.replace(/\s+/g, '')}`} />}
                    className="cursor-pointer rounded-none py-2"
                  >
                    Call {COMPANY_INFO.dispatch}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="inline-flex items-center justify-center rounded-md bg-[#B58B2A] hover:bg-[#9E771F] text-[#112418] text-[11px] sm:text-xs font-bold uppercase tracking-wider px-4 sm:px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 min-h-[40px] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D4423]"
            >
              REQUEST SERVICE
            </a>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0D4423] hover:bg-[#0D4423]/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#0D4423]"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Square Slide-out Left Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/55 transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto border-r-4 border-[#0D4423] motion-safe:animate-in motion-safe:slide-in-from-left motion-safe:duration-300">
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                aria-label="TLG Security Service Home"
                className="block shrink-0"
              >
                <img
                  src={LOGO_URL}
                  alt="TLG Security Service"
                  className="h-10 w-auto object-contain"
                />
              </a>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#0D4423] hover:bg-zinc-100 rounded-none"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <nav aria-label="Mobile menu" className="flex flex-col px-6 py-4 divide-y divide-zinc-200">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="py-3.5 text-base font-semibold text-[#0D4423] hover:text-[#856314] min-h-[44px] flex items-center"
              >
                Home
              </a>

              <div className="py-2">
                <div className="flex items-center justify-between py-2">
                  <a
                    href="/services"
                    onClick={(e) => handleLinkClick(e, '/services')}
                    className="text-base font-semibold text-[#0D4423] hover:text-[#856314] min-h-[44px] flex items-center flex-1"
                  >
                    Services
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setExpandedMenu((prev) => prev === 'services' ? null : 'services')}
                    aria-label={expandedMenu === 'services' ? 'Collapse services list' : 'Expand services list'}
                    aria-expanded={expandedMenu === 'services'}
                    className="w-11 h-11 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-none"
                  >
                    {expandedMenu === 'services' ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {expandedMenu === 'services' && (
                  <div className="pl-3 pb-3 flex flex-col gap-1 motion-safe:animate-in motion-safe:slide-in-from-top-2 motion-safe:fade-in-0 motion-safe:duration-200">
                    {SERVICES.map((svc) => (
                      <a
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={(e) => handleLinkClick(e, `/services/${svc.slug}`)}
                        className="py-2 text-sm text-zinc-700 hover:text-[#0D4423] min-h-[40px] flex items-center"
                      >
                        {svc.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-2">
                <div className="flex items-center justify-between py-2">
                  <a
                    href="/about"
                    onClick={(e) => handleLinkClick(e, '/about')}
                    className="text-base font-semibold text-[#0D4423] hover:text-[#856314] min-h-[44px] flex items-center flex-1"
                  >
                    About Us
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setExpandedMenu((prev) => prev === 'about' ? null : 'about')}
                    aria-label={expandedMenu === 'about' ? 'Collapse About Us menu' : 'Expand About Us menu'}
                    aria-expanded={expandedMenu === 'about'}
                    className="w-11 h-11 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-none"
                  >
                    {expandedMenu === 'about' ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                {expandedMenu === 'about' && (
                  <div className="pl-3 pb-3 flex flex-col gap-1 motion-safe:animate-in motion-safe:slide-in-from-top-2 motion-safe:fade-in-0 motion-safe:duration-200">
                    {[
                      { label: 'About TLG', path: '/about' },
                      { label: 'Gallery', path: '/gallery' },
                      { label: 'News', path: '/news' },
                      { label: 'Events', path: '/events' },
                    ].map((item) => (
                      <a
                        key={item.path}
                        href={item.path}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className="py-2 text-sm text-zinc-700 hover:text-[#0D4423] min-h-[40px] flex items-center"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-2">
                <div className="flex items-center justify-between py-2">
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="text-base font-semibold text-[#0D4423] hover:text-[#856314] min-h-[44px] flex items-center flex-1"
                  >
                    Contact Us
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setExpandedMenu((prev) => prev === 'contact' ? null : 'contact')}
                    aria-label={expandedMenu === 'contact' ? 'Collapse Contact Us menu' : 'Expand Contact Us menu'}
                    aria-expanded={expandedMenu === 'contact'}
                    className="w-11 h-11 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-none"
                  >
                    {expandedMenu === 'contact' ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                {expandedMenu === 'contact' && (
                  <div className="pl-3 pb-3 flex flex-col gap-1 motion-safe:animate-in motion-safe:slide-in-from-top-2 motion-safe:fade-in-0 motion-safe:duration-200">
                    <a
                      href="/contact"
                      onClick={(e) => handleLinkClick(e, '/contact')}
                      className="py-2 text-sm text-zinc-700 hover:text-[#0D4423] min-h-[40px] flex items-center"
                    >
                      Request Service
                    </a>
                    <a
                      href="/faqs"
                      onClick={(e) => handleLinkClick(e, '/faqs')}
                      className="py-2 text-sm text-zinc-700 hover:text-[#0D4423] min-h-[40px] flex items-center"
                    >
                      FAQs
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.dispatch.replace(/\s+/g, '')}`}
                      className="py-2 text-sm text-zinc-700 hover:text-[#0D4423] min-h-[40px] flex items-center"
                    >
                      Call {COMPANY_INFO.dispatch}
                    </a>
                  </div>
                )}
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
