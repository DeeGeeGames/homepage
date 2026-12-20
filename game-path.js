export const gamePath = function (id) {
	const slug = id === 'iron-wake-title' ? 'heavy-rig' : id.replace(/-(title|ring)$/, '');
	return `/games/${slug}/`;
};
