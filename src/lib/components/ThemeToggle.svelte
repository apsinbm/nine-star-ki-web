<script lang="ts">
	import { theme } from '$lib/stores/theme';
</script>

<button
	class="theme-toggle"
	onclick={() => theme.toggle()}
	aria-label="Toggle dark mode"
	role="switch"
	aria-checked={$theme === 'dark'}
>
	{$theme === 'dark' ? '☀️' : '🌙'}
</button>

<style>
	.theme-toggle {
		width: 44px;
		height: 44px;
		border-radius: var(--radius-lg);
		border: 1px solid var(--color-border);
		background-color: var(--color-surface);
		cursor: pointer;
		font-size: 1.25rem;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.2s ease;
	}

	.theme-toggle:hover {
		opacity: 0.8;
	}

	.theme-toggle:active {
		transform: scale(0.95);
	}
</style>
