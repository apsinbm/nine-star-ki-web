<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		variant?: 'primary' | 'secondary';
		disabled?: boolean;
		href?: string;
		type?: 'button' | 'submit';
		onclick?: () => void;
		class?: string;
	}

	const {
		children,
		variant = 'primary',
		disabled = false,
		href,
		type = 'button',
		onclick,
		class: className = '',
	}: Props = $props();
</script>

{#if href}
	<a {href} class="btn btn-{variant} {className}" class:disabled>
		{@render children()}
	</a>
{:else}
	<button {type} {disabled} class="btn btn-{variant} {className}" onclick={onclick}>
		{@render children()}
	</button>
{/if}

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-13) var(--space-34);
		border-radius: var(--radius-xl);
		font-family: var(--font-sans);
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.25;
		min-height: 52px;
		border: none;
		cursor: pointer;
		transition: all 0.2s ease;
		text-decoration: none;
		width: 100%;
	}

	.btn-primary {
		background-color: var(--color-accent);
		color: white;
		box-shadow: var(--shadow-sm);
	}

	.btn-primary:hover:not(:disabled) {
		opacity: 0.9;
		transform: translateY(-1px);
		box-shadow: var(--shadow-md);
	}

	.btn-primary:active:not(:disabled) {
		transform: scale(0.98);
	}

	.btn-secondary {
		background-color: var(--color-surface);
		color: var(--color-primary);
		border: 1px solid var(--color-border);
	}

	.btn-secondary:hover:not(:disabled) {
		background-color: var(--color-border);
	}

	.btn:disabled,
	.disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
</style>
