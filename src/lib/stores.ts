import { browser } from '$app/environment';
import { writable } from 'svelte/store';

export const token = writable<string | null>(
	browser ? localStorage.getItem('token') : null
);

token.subscribe((t) => {
	if (browser) {
		t ? localStorage.setItem('token', t) : localStorage.removeItem('token');
	}
});
