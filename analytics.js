const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
const playgroundGames = new Map();

export const trackGameLaunch = function (url, mode) {
	const game = playgroundGames.get(url);
	if (game) window.gtag?.('event', 'game_launch', { ...game, launch_mode: mode });
};

// Keep local development and builds without a valid GA4 ID free of tracking.
if (import.meta.env.PROD && measurementId && /^G-[A-Z0-9]+$/.test(measurementId)) {
	window.dataLayer = window.dataLayer || [];
	window.gtag = function () {
		window.dataLayer.push(arguments);
	};

	window.gtag('js', new Date());
	window.gtag('config', measurementId);

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
	document.head.append(script);

	// Match the original catalog links as well as the Details and game menu copies.
	for (const link of document.querySelectorAll('.game-panel a.launch')) {
		if (link.origin !== 'https://experiments.deegeegames.com') continue;
		const match = link.pathname.match(/^\/games\/([^/]+)\/?$/);
		const name = link.closest('.game-panel').querySelector('.game-title')?.textContent.trim();
		if (match && name) playgroundGames.set(link.href, { game_id: match[1], game_name: name });
	}
	const trackStandalone = function (event) {
		if (event.defaultPrevented || !(event.target instanceof Element)) return;
		const link = event.target.closest('a[href]');
		if (link) trackGameLaunch(link.href, 'standalone');
	};
	document.addEventListener('click', trackStandalone);
	document.addEventListener('auxclick', function (event) {
		if (event.button === 1) trackStandalone(event);
	});
}
