const API_BASE = import.meta.env.PROD
	? 'https://api.football-data.org/v4'
	: '/football-api';

export const apiFetch = async <T>(
	endpoint: string,
	options: RequestInit = {}
): Promise<T> => {
	const headers = new Headers(options.headers);
	headers.set('Content-Type', 'application/json');

	const response = await fetch(`${API_BASE}${endpoint}`, {
		...options,
		headers,
	});

	if (!response.ok) {
		if (response.status === 401) throw new Error('Invalid API token');
		if (response.status === 429) throw new Error('Rate limit exceeded');
		throw new Error(`API Error: ${response.status}`);
	}
	return await response.json();
};

export default apiFetch;