<script lang="ts">
	import Logo from '$lib/logo.svelte';
	import { page } from '$app/state';

	const paths = [
		{
			path: '/qna',
			name: 'questions'
		}
	];
</script>

<header>
	<Logo class="drop-shadow-logo" size="2" />
	<ul>
		{#each paths as path}
			<a href={path.path}>
				<li aria-current={page.url.pathname === path.path}>{path.name}</li>
			</a>
		{/each}
	</ul>
	<small class="mr-2 ml-auto">admin panel</small>
</header>

<style lang="postcss">
	@reference "$styles";

	header {
		@apply my-2 flex items-center gap-x-4 border-2 border-neutral-800 bg-[url('$lib/assets/navigation-background.png')] bg-cover p-2 text-[18px] shadow-sm;

		ul {
			@apply flex flex-wrap justify-center gap-2;

			a {
				@apply no-underline;

				li {
					@apply cursor-pointer border-2 border-neutral-700 border-r-neutral-900 border-b-neutral-900 bg-neutral-800 px-4 grayscale select-none;
				}

				&:active li,
				li[aria-current='true'] {
					@apply cursor-default border-t-neutral-900 border-r-neutral-700 border-b-neutral-700 border-l-neutral-900;
				}
			}
		}
	}
</style>
