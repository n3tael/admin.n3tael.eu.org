<script lang="ts">
	import { fetchAPI } from '$lib/api';
	import Loading from '$lib/loading.svelte';
	import Panel from '$lib/panel.svelte';

	type Question = {
		id: number;
		name: string;
		content: string;
		answer: string | null;
		created_at: string;
	};

	let questions: Promise<Question[]> = $state(getQuestions());

	async function publishAnswer(
		e: SubmitEvent & { currentTarget: HTMLFormElement }
	) {
		e.preventDefault();

		const data = new FormData(e.currentTarget);

		await fetchAPI(
			`${import.meta.env.VITE_QNA_API_SERVER}/questions/${data.get('id')}/answer`,
			'POST',
			{ content: data.get('content') }
		);
	}

	async function deleteQuestion(
		e: SubmitEvent & { currentTarget: HTMLFormElement }
	) {
		e.preventDefault();

		const data = new FormData(e.currentTarget);

		await fetchAPI(
			`${import.meta.env.VITE_QNA_API_SERVER}/questions/${data.get('id')}`,
			'DELETE',
			null
		);

		questions = getQuestions();
	}

	async function getQuestions() {
		return await fetchAPI(
			`${import.meta.env.VITE_QNA_API_SERVER}/questions/all`,
			'GET',
			null
		).then((r) => r.json());
	}
</script>

<small>Questions</small>

<div class="grid grid-cols-3 gap-1.5">
	<Panel title="total questions" data={questions}>
		{#snippet content(data: any[])}
			{data.length}
		{/snippet}
	</Panel>
	<Panel title="answered" data={questions}>
		{#snippet content(data: any[])}
			{data.filter((q) => q.answer).length}
		{/snippet}
	</Panel>
	<Panel title="unanswered" data={questions}>
		{#snippet content(data: any[])}
			{data.filter((q) => !q.answer).length}
		{/snippet}
	</Panel>
</div>

{#await questions}
	<div class="my-24 flex justify-center">
		<Loading />
	</div>
{:then questions}
	<div id="questions">
		{#each questions as question}
			<div class="question">
				<div class="flex items-center gap-2">
					<small style="color:#{question.name};filter:none"
						>#{question.name}</small>
					<small title={question.created_at}
						>{new Date(question.created_at).toDateString()}</small>
					<form class="contents" onsubmit={deleteQuestion}>
						<input type="hidden" name="id" value={question.id} />
						<button class="ml-auto text-white" type="submit">✕</button>
					</form>
				</div>
				<p>{question.content}</p>
				<form
					class="mb-1.5 flex flex-col gap-2 border-t-2 border-neutral-800 pt-2"
					onsubmit={publishAnswer}>
					<div class="flex items-center justify-between">
						<small>answer</small>
						<button class="ml-auto" type="submit">publish</button>
					</div>
					<input type="hidden" name="id" value={question.id} />
					<textarea name="content">{question.answer}</textarea>
				</form>
			</div>
		{:else}
			<small class="text-center my-16">nothing here yet</small>
		{/each}
	</div>
{:catch e}
	<small class="my-16 text-center">{e}</small>
{/await}

<style lang="postcss">
	@reference "$styles";

	#questions {
		@apply my-2 flex flex-col gap-2;

		.question {
			@apply border-2 border-neutral-800 px-3 py-2;

			p {
				@apply break-all;
			}
		}
	}
</style>
