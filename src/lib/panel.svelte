<script lang="ts">
	import type { Snippet } from 'svelte';
	import Loading from './loading.svelte';

	let {
		title,
		data,
		content
	}: { title: string; data: Promise<any[]>; content: Snippet<[any[]]> } =
		$props();
</script>

<div
	class="border-2 border-neutral-800 bg-[url('$lib/assets/navigation-background.png')] bg-cover px-4 py-2">
	<small>{title}</small>
	<p>
		{#await data}
			<Loading />
		{:then data}
			{@render content(data)}
		{:catch e}
			—
		{/await}
	</p>
</div>
