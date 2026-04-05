'use client';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ShinyText from '@/components/ui/shiny-text';

interface FooterLink {
	title: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
	label: string;
	links: FooterLink[];
}

const footerLinks: FooterSection[] = [
	{
		label: 'Product',
		links: [
			{ title: 'Home', href: '/#home' },
			{ title: 'Diensten', href: '/#diensten' },
			{ title: 'Werkwijze', href: '/#werkwijze' },
			{ title: 'Pakketten', href: '/#pakketten' },
			{ title: 'Portfolio', href: '/#portfolio' },
			{ title: 'Contact', href: '/#contact' },
		],
	},
	{
		label: 'Bedrijf',
		links: [
			{ title: 'Over Ons', href: '/about' },
			{ title: 'Veelgestelde Vragen', href: '/faq' },
			{ title: 'Algemene Voorwaarden', href: '/terms' },
			{ title: 'Privacybeleid', href: '/privacy' },
		],
	},
	{
		label: 'Kennisbank',
		links: [
			{ title: 'Blog', href: '/blog' },
			{ title: 'Referenties', href: '/referenties' },
			{ title: 'Vacatures', href: '/vacatures' },
			{ title: 'Klantenservice', href: '/help' },
		],
	},
];

export function Footer() {
	const location = useLocation();

	return (
		<footer className="relative mx-auto w-full max-w-5xl flex flex-col items-center justify-between rounded-[2rem] border border-white/10 bg-neutral-900/40 backdrop-blur-md px-8 py-10 mt-24 mb-6 shadow-2xl overflow-hidden overflow-x-hidden">
			<div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

			<div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8 max-w-6xl">
				<div className="space-y-4">
					<div className="text-xl font-bold tracking-tight">
						<ShinyText text="VERTEX STUDIOS" speed={5} color="#d4d4d4" shineColor="#ffffff" spread={110} />
					</div>
					<p className="text-muted-foreground mt-4 text-sm max-w-sm">
						Wij bouwen high-end websites die uw bedrijf laten groeien — niet alleen mooi, maar meetbaar effectief.
					</p>
					<div className="pt-2 space-y-2 text-sm text-muted-foreground">
						<a href="mailto:hello@vertexstudios.nl" className="flex items-center gap-2 hover:text-white transition-colors">
							<span>✉️</span> hello@vertexstudios.nl
						</a>
						<a href="tel:+31200000000" className="flex items-center gap-2 hover:text-white transition-colors">
							<span>📞</span> +31 20 000 0000
						</a>
					</div>
					{/* Social links */}
					<div className="flex items-center gap-3 pt-2">
						<a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm hover:bg-white/10 transition-colors text-neutral-400 hover:text-white">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
								<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
							</svg>
						</a>
						<a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm hover:bg-white/10 transition-colors text-neutral-400 hover:text-white">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
								<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
							</svg>
						</a>
						<a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm hover:bg-white/10 transition-colors text-neutral-400 hover:text-white">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
								<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
							</svg>
						</a>
					</div>
					<p className="text-muted-foreground text-xs pt-2">
						© {new Date().getFullYear()} Vertex Studios. Alle rechten voorbehouden.
					</p>
				</div>

				<div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
					{footerLinks.map((section) => (
						<div key={section.label} className="mb-10 md:mb-0">
							<h3 className="text-sm font-semibold text-white/90">{section.label}</h3>
							<ul className="text-muted-foreground mt-4 space-y-2 text-sm">
								{section.links.map((link) => (
									<li key={link.title} className="relative z-50">
										<Link
											to={link.href}
											onClick={(e) => {
												if (link.href.startsWith('/#')) {
													e.preventDefault();
													const targetUrl = new URL(link.href, window.location.origin);
													const element = document.querySelector(targetUrl.hash);
													
													if (targetUrl.pathname === location.pathname && element) {
														element.scrollIntoView({ behavior: 'smooth' });
														window.history.pushState(null, '', link.href);
													} else {
														window.location.href = link.href;
													}
												}
											}}
											className="hover:text-foreground flex items-center transition-all duration-300 w-full py-1.5"
										>
											{link.icon && <link.icon className="me-2 size-4 shrink-0" />}
											{link.title}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</footer>
	);
}
