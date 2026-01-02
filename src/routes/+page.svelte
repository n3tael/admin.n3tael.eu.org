<script lang="ts">
	import Logo from '$lib/logo.svelte';
	import { goto } from '$app/navigation';
	import { token as Stoken } from '$lib/stores';
	import { browser } from '$app/environment';
	import Loading from '$lib/loading.svelte';

	let token = $state('');

	async function setToken(e: SubmitEvent) {
		e.preventDefault();

		Stoken.set(token);

		goto('/qna/');
	}
</script>

<div class="flex h-screen flex-col items-center justify-center gap-y-16">
	<Logo size="8" class="drop-shadow-logo" />
	{#if browser}
		<form class="flex flex-col" onsubmit={setToken}>
			<label for="token"><small>Token</small></label>
			<div class="flex gap-2">
				<input
					id="token"
					type="password"
					name="password"
					autocomplete="off"
					placeholder="blushes like tomato"
					bind:value={token} />
				<button
					class="shrink-0 pr-2.5! pl-3!"
					type="submit"
					aria-label="login button">→</button>
			</div>
		</form>
	{:else}
		<Loading />
	{/if}
</div>
