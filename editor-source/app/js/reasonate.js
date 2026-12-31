/*global document, window*/
/*
 * The Reasonate grammar: three kinds of box (Question, Pro, Con) and one
 * kind of link. Position and colour say what a box does:
 *   below a claim   same type supports it, the other type objects to it
 *   to the right    same type builds the bridge, the other type breaks it
 * "To the right" is a box sharing a bracket with the support or objection
 * it is about, which is always the FIRST box in that bracket.
 *
 * A box's type is its badge text (attr.claimLabel), a field Because already
 * reads, so a saved .mup opens there with the same letters and colours.
 */
export const TYPES = {
	Q: { name: 'Question', color: '#c5e8c5' },
	P: { name: 'Pro', color: '#fff2a3' },
	C: { name: 'Con', color: '#c3dff7' }
};
export const LINK_ATTR = { contentLocked: true, group: 'neutral' };

const isGroup = n => !!(n && n.attr && n.attr.group),
	isSticky = n => !!(n && n.attr && Array.isArray(n.attr.styleNames) &&
		n.attr.styleNames.indexOf('sticky_note') >= 0);

export const typeOf = n => {
	const t = n && n.attr && n.attr.claimLabel;
	return Object.prototype.hasOwnProperty.call(TYPES, t) ? t : null;
};
export const boxAttr = type => ({ claimLabel: type, style: { background: TYPES[type].color } });

// the boxes of a bracket, left to right
export const boxesIn = group => Object.keys((group && group.ideas) || {})
	.sort((a, b) => parseFloat(a) - parseFloat(b))
	.map(k => group.ideas[k])
	.filter(n => !isGroup(n) && !isSticky(n));

// where a box sits: { group, boxes, index }, or null if it is in no bracket
export const placeOf = function (content, id) {
	const group = content && content.findParent(id);
	if (!isGroup(group)) { return null; }
	const boxes = boxesIn(group);
	return { group, boxes, index: boxes.findIndex(b => String(b.id) === String(id)) };
};
// a support or objection that has bridges beside it
export const leadsBridges = function (content, id) {
	const place = placeOf(content, id);
	return !!(place && place.index === 0 && place.boxes.length > 1);
};

// what a box does, read off its position and type
export const roleOf = function (content, node) {
	const type = typeOf(node),
		place = type && placeOf(content, node.id);
	if (!place) { return ''; }
	if (place.index > 0) {
		const lead = typeOf(place.boxes[0]);
		if (!lead || type === 'Q') { return ''; }
		return type === lead ? 'builds the bridge' : 'breaks the bridge';
	}
	const above = typeOf(content.findParent(place.group.id));
	if (!above) { return ''; }
	if (above === 'Q') { return type === 'Q' ? 'follows from the question above' : 'answers the question above'; }
	if (type === 'Q') { return 'asks about the claim above'; }
	return type === above ? 'supports the claim above' : 'objects to the claim above';
};

let toast = null, timer = 0;
export function notify(text, ms, where) {
	if (toast) { toast.remove(); }
	window.clearTimeout(timer);
	toast = document.createElement('div');
	toast.className = 'rs-toast' + (where ? ' ' + where : '');
	toast.setAttribute('role', 'status');
	document.body.appendChild(toast);
	window.requestAnimationFrame(() => { if (toast) { toast.textContent = text; } });
	timer = window.setTimeout(() => { if (toast) { toast.remove(); toast = null; } }, ms || 5000);
}
