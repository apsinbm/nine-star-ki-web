<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
	import { page } from '$app/state';
</script>

<header class="header">
	<div class="header-inner container">
		<a href="/" class="logo" aria-label="Nine Star Ki home">
			<svg class="logo-spiral" viewBox="0 0 34 34" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg">
				<circle cx="17" cy="17" r="16" stroke="var(--color-accent)" stroke-width="1.5" opacity="0.4"/>
				<path d="M17 1C17 1 33 1 33 17C33 25 29 33 17 33C9 33 1 27 1 17C1 10 5 3.5 13 2C18 1.2 24 3 27 8C29 11.5 29 17 25 21C22 24 17 25 14 23C11.5 21.5 11 18 13 16C14.5 14.5 17 14.5 18 16C18.5 17 18 18.5 17 18.5" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
			</svg>
			<span class="logo-text">Nine Star Ki</span>
		</a>
		<nav class="nav" aria-label="Main navigation">
			<a href="/" class:active={page.url.pathname === '/'}>Calculator</a>
			<a href="/learn" class:active={page.url.pathname === '/learn'}>Learn</a>
			<ThemeToggle />
		</nav>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 100;
		background-color: var(--color-background);
		border-bottom: 1px solid var(--color-border);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		transition: background-color 0.3s ease;
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: var(--header-height);
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-8);
		text-decoration: none;
		color: var(--color-primary);
	}

	.logo-text {
		font-family: var(--font-serif);
		font-size: 1.25rem;
		color: var(--color-primary);
		white-space: nowrap;
	}

	.nav {
		display: flex;
		align-items: center;
		gap: var(--space-21);
	}

	@media (max-width: 400px) {
		.logo { gap: var(--space-5); }
		.logo-spiral { width: 28px; height: 28px; }
		.logo-text { font-size: 1.05rem; }
		.nav { gap: var(--space-13); }
		.nav a:not(.logo) { font-size: 0.8125rem; }
	}

	.nav a:not(.logo) {
		font-family: var(--font-sans);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-decoration: none;
		transition: color 0.2s;
		padding: var(--space-5) 0;
		border-bottom: 2px solid transparent;
	}

	.nav a:not(.logo):hover,
	.nav a:not(.logo).active {
		color: var(--color-primary);
		border-bottom-color: var(--color-accent);
	}
</style>
