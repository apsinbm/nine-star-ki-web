<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		class?: string;
	}

	const { children, class: className = '' }: Props = $props();
</script>

<div class="card {className}">
	{@render children()}
</div>

<style>
	.card {
		background-color: var(--color-surface);
		border-radius: var(--radius-xl);
		padding: var(--space-21);
		margin-bottom: var(--space-21);
		box-shadow: var(--shadow-md);
		transition: background-color 0.3s ease, box-shadow 0.3s ease;
	}

	:global([data-theme="dark"]) .card {
		border: 1px solid var(--color-border);
	}
</style>
