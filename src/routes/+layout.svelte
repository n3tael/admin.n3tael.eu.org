<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.png';
	import { goto } from '$app/navigation';
	import { token } from '$lib/stores';
	import { Toaster } from 'svelte-sonner';
	import { browser } from '$app/environment';
	import { page } from '$app/state';

	token.subscribe((t) => {
		if (browser) {
			if (!t || t === '') goto('/');
			else goto('/qna');
		}
	});

	let { children } = $props();
</script>

<Toaster
	position="top-center"
	toastOptions={{
		unstyled: true,
		classes: {
			toast:
				'bg-neutral-900 p-2 border-2 border-neutral-800 w-full flex gap-2 shadow-sm',
			title: 'font-small text-small text-neutral-500 grayscale',
			description: 'font-display grayscale'
		}
	}}>
	{#snippet errorIcon()}
		<span class="px-1 font-display grayscale">✕</span>
	{/snippet}
</Toaster>

<svelte:head>
	<title
		>n3tael/admin{page.url.pathname !== '/' ? page.url.pathname : ''}</title>
	<link rel="icon" href={favicon} />
</svelte:head>
{@render children()}
