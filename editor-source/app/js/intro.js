/*global document*/
/*
 * First-visit introduction to the map grammar; Help reopens it.
 */

import { track } from './analytics.js';
import { initModal } from './a11y.js';
import { storage } from './storage.js';

const KEY = 'because.intro.dismissed';

export function makeIntro(quiet) {
	let overlay = null,
		modal = null;

	const close = function (rememberChoice) {
			if (!overlay) { return; }
			if (rememberChoice) {
				const box = overlay.querySelector('#intro-dont-show');
				storage.write(KEY, box && box.checked ? '1' : '0');
				track('intro_dismissed', { dont_show_again: box && box.checked ? 'yes' : 'no' });
			}
			// modal.close() removes the overlay and restores focus
			if (modal) { modal.close(); modal = null; }
			overlay = null;
		},
		show = function (trigger) {
			if (overlay) { return; }
			track('intro_shown', { trigger: trigger || 'menu' });
			overlay = document.createElement('div');
			overlay.className = 'panel-overlay';
			overlay.innerHTML =
				'<div class="panel intro-panel">' +
				'<h2>Map a Reasonate dialogue</h2>' +
				'<p>Start with a <b>Question</b>, then add a <b>Pro</b> box below it with the answer being defended. ' +
				'After that, where you put a box and which team it is on say what it does:</p>' +
				'<table class="rs-key"><thead><tr><td></td><th scope="col">Same team</th><th scope="col">Other team</th></tr></thead><tbody>' +
				'<tr><th scope="row">Below a claim</th><td>supports it</td><td>objects to it</td></tr>' +
				'<tr><th scope="row">Right of a support or objection</th><td>builds the bridge</td><td>breaks the bridge</td></tr>' +
				'</tbody></table>' +
				'<p>Select a box, then use the buttons at the top, or press <kbd>P</kbd> or <kbd>C</kbd> to add below and ' +
				'<kbd>Shift+P</kbd> or <kbd>Shift+C</kbd> to add a bridge. Press <kbd>?</kbd> for every key. ' +
				'Your map stays on this device, so use <b>File&nbsp;&gt;&nbsp;Save</b> to keep a copy.</p>' +
				'<div class="intro-footer">' +
				'<label><input type="checkbox" id="intro-dont-show"> Don’t show this again</label>' +
				'<button type="button" class="intro-start">Get started</button>' +
				'</div>' +
				'</div>';
			overlay.querySelector('.intro-start').addEventListener('click', () => close(true));
			overlay.addEventListener('click', function (e) {
				if (e.target === overlay) { close(true); }
			});
			document.body.appendChild(overlay);
			// Escape counts as dismissal-with-remember, same as click-away
			modal = initModal(overlay, {
				initialFocus: overlay.querySelector('.intro-start'),
				onRequestClose: () => close(true)
			});
		};

	// the example opens without the welcome box in front of it
	if (!quiet && storage.read(KEY) !== '1') { show('first_visit'); }

	return { show: () => show('menu'), hide: () => close(false) };
}
