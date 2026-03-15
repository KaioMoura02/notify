<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { notifications } from '$lib/notification.svelte';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	let eventSource: EventSource;

	onMount(() => {
		eventSource = new EventSource('/api/webhook');

		eventSource.onmessage = (event) => {
			const data = JSON.parse(event.data);
			notifications.add(data.message);
		};

		eventSource.onerror = () => {
			console.error('SSE desconectado, tentando reconectar...');
		};
	});

	onDestroy(() => {
		eventSource?.close();
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<main class="flex h-screen flex-col overflow-hidden bg-gray-800">
	{@render children()}
</main>
