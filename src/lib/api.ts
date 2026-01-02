import { toast } from 'svelte-sonner';
import { get } from 'svelte/store';
import { token } from './stores';

export async function fetchAPI(
	url: string,
	method: string,
	body: Object | null
) {
	const headers = new Headers();
	headers.set('Authorization', `Bearer ${get(token)}`);
	if (method !== 'GET') headers.set('Content-Type', `application/json`);

	const body_enc = method !== 'GET' ? JSON.stringify(body) : null;

	const response = await fetch(url, {
		method,
		headers,
		body: body_enc
	});

	switch (response.status) {
		case 401:
			toast.error('unauthorized', {
				description: "don't try to hack this panel"
			});
			token.set('');
			break;
		case 400:
			toast.error('bad request', {
				description: await response
					.clone()
					.json()
					.then((r) => r.error)
			});
			break;
		case 500:
			toast.error('internal error', {
				description: await response
					.clone()
					.json()
					.then((r) => r.error)
			});
			break;
	}

	return response;
}
