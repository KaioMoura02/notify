<script lang="ts">
	import { notifications } from '$lib/notification.svelte';
</script>

<button
	onclick={() => notifications.clear()}
	class="relative cursor-pointer border-none bg-none text-2xl"
>
	🔔
	{#if notifications.count > 0}
		<span
			class="py txet-center absolute -top-1 -right-2 min-w-4 rounded-full bg-red-500 px-1 text-xs text-white"
			>{notifications.count}</span
		>
	{/if}
</button>
