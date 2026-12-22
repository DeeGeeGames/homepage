import { load } from 'cheerio';
import { gamePath } from './game-path.js';

const $ = load(await Bun.file('dist/index.html').text());
const home = $('link[rel="canonical"]').attr('href');
const paths = new Set();

const writePage = async function (id, name, description, image) {
	const path = gamePath(id);
	if (!/^\/games\/[a-z0-9-]+\/$/.test(path) || paths.has(path) || !name || !description || !image.attr('src')?.startsWith('/assets/')) {
		throw new Error(`Invalid or duplicate game page: ${id}`);
	}
	paths.add(path);
	const url = new URL(path, home).href;
	const title = `${name} · DeeGee Games`;
	$('title').text(title);
	$('link[rel="canonical"]').attr('href', url);
	$('meta[name="description"]').attr('content', description);
	$('meta[property="og:url"]').attr('content', url);
	const fields = {
		title, description,
		image: new URL(image.attr('src'), home).href,
		'image:alt': image.attr('alt') || name,
	};
	for (const [key, value] of Object.entries(fields)) {
		$(`meta[property="og:${key}"]`).attr('content', value);
		$(`meta[name="twitter:${key}"]`).attr('content', value);
	}
	await Bun.write(`dist${path}index.html`, $.html());
};

for (const key of ['title', 'description', 'image', 'image:alt']) {
	$('head').append(`<meta name="twitter:${key}">\n`);
}
for (const panel of $('.game-panel')) {
	const heading = $(panel).find('.game-title');
	await writePage(heading.attr('id'), heading.text().trim(), $(panel).find('.description').text().trim(), $(panel).find('.art img').first());
}
for (const ring of $('[data-ring]')) {
	const name = $(ring).children('h2').text().trim();
	await writePage($(ring).attr('id') + '-ring', name, `Explore ${$(ring).find('.game-panel').length} games from DeeGee Games.`, $(ring).find('.art img').first());
}
