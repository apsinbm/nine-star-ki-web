<script lang="ts">
	import '../app.css';
	import { Header, Footer } from '$lib/components';
	import { theme } from '$lib/stores/theme';
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();

	onMount(() => {
		document.documentElement.setAttribute('data-theme', $theme);
	});
</script>

<svelte:head>
	<meta name="theme-color" content={$theme === 'dark' ? '#1C1917' : '#FAFAF8'} />
</svelte:head>

<div class="app">
	<Header />
	<main class="main">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.app {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.main {
		flex: 1;
		padding-top: var(--space-34);
		padding-bottom: var(--space-55);
	}
</style>
