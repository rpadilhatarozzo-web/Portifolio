document.addEventListener('DOMContentLoaded', () => {
	const navLinks = document.querySelectorAll('.main-nav a');

	// Smooth scroll for anchor links
	navLinks.forEach(link => {
		link.addEventListener('click', function (e) {
			const href = this.getAttribute('href');
			if (href && href.startsWith('#')) {
				const target = document.querySelector(href);
				if (target) {
					e.preventDefault();
					target.scrollIntoView({ behavior: 'smooth', block: 'start' });
					history.replaceState(null, '', href);
				}
			}
		});
	});

	// Simple scroll-spy to highlight active nav item
	const sections = Array.from(document.querySelectorAll('main .card, main section[id]')).filter(s => s.id);
	function onScroll() {
		const offset = window.innerHeight * 0.25;
		let currentId = null;
		sections.forEach(sec => {
			const rect = sec.getBoundingClientRect();
			if (rect.top <= offset) currentId = sec.id;
		});
		navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();
});
