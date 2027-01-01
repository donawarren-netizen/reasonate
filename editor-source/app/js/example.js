/*
 * The worked example behind Help > "Open the example" and the website's
 * "Start with an example" link (editor/#example): one short dialogue that
 * uses all four moves.
 */
import { boxAttr, LINK_ATTR } from './reasonate.js';

export const EXAMPLE_NAME = 'Pets example.mup';

// [type, text, ...brackets below it], a bracket being a list of boxes, left to right
const DIALOGUE = ['Q', 'Which animals make good pets?', [
	['P', 'Cats make good pets.', [
		['P', 'Cats are independent.'],
		['P', 'Independent animals make good pets.', [
			['P', 'People like independent pets.', [
				['C', 'People like to feel needed.'],
				['C', 'If people like to feel needed, then probably people don’t like independent pets.', [
					['C', 'Independent pets don’t make people feel needed.']
				]],
				['P', 'People can feel needed by their friends and family.']
			]]
		]]
	]]
]];

export function exampleMap() {
	let id = 0;
	const keyed = list => Object.fromEntries(list.map((n, i) => [i + 1, n])),
		box = function (entry) {
			const node = { id: ++id, title: entry[1], attr: boxAttr(entry[0]) },
				below = entry.slice(2);
			if (below.length) {
				node.ideas = keyed(below.map(boxes => ({
					id: ++id, title: 'group', attr: Object.assign({}, LINK_ATTR), ideas: keyed(boxes.map(box))
				})));
			}
			return node;
		};
	return {
		formatVersion: 3,
		id: 'root',
		title: 'Pets example',
		attr: { theme: 'argMappingSimple' },
		ideas: { 1: box(DIALOGUE) }
	};
}
