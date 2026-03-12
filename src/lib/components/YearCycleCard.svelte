<script lang="ts">
	import type { YearCycle } from '$lib/types';

	interface Props {
		cycle: YearCycle;
		showSolarYear?: boolean;
		solarYear?: number;
	}

	const { cycle, showSolarYear = false, solarYear }: Props = $props();

	const seasonColorMap: Record<string, string> = {
		'Winter': 'var(--season-winter)',
		'Early Spring': 'var(--season-early-spring)',
		'Spring': 'var(--season-spring)',
		'Late Spring': 'var(--season-late-spring)',
		'Summer': 'var(--season-summer)',
		'High Summer': 'var(--season-high-summer)',
		'Late Summer': 'var(--season-late-summer)',
		'Autumn': 'var(--season-autumn)',
		'Late Autumn': 'var(--season-late-autumn)',
	};

	const seasonColor = $derived(seasonColorMap[cycle.season] || 'var(--color-accent)');
</script>

<div class="year-cycle-card">
	<div class="header">
		<div class="year-badge" style="background-color: {seasonColor}">
			{cycle.number}
		</div>
		<div class="title-container">
			<h3>{cycle.name}</h3>
			{#if showSolarYear && solarYear}
				<span class="solar-year">Solar Year {solarYear}</span>
			{/if}
		</div>
	</div>

	<span class="season-label" style="color: {seasonColor}">{cycle.season}</span>
	<p class="theme">{cycle.theme}</p>

	<div class="keywords">
		{#each cycle.keywords as keyword}
			<span class="keyword" style="border-color: {seasonColor}">{keyword}</span>
		{/each}
	</div>

	<div class="guidance">
		<span class="guidance-label">Guidance</span>
		<p class="guidance-text">{cycle.guidance}</p>
	</div>
</div>

<style>
	.year-cycle-card {
		background-color: var(--color-surface);
		border-radius: var(--radius-xl);
		padding: var(--space-34);
		box-shadow: var(--shadow-md);
		transition: background-color 0.3s ease;
	}

	:global([data-theme="dark"]) .year-cycle-card {
		border: 1px solid var(--color-border);
	}

	.header {
		display: flex;
		align-items: center;
		gap: var(--space-21);
		margin-bottom: var(--space-13);
	}

	.year-badge {
		width: 64px;
		height: 64px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-sans);
		font-weight: 700;
		font-size: 1.75rem;
		color: white;
		flex-shrink: 0;
	}

	.title-container h3 {
		margin: 0;
	}

	.solar-year {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-secondary);
	}

	.season-label {
		font-size: 0.8125rem;
		font-weight: 600;
		display: block;
		margin-bottom: var(--space-8);
	}

	.theme {
		margin: var(--space-8) 0;
		line-height: 1.618;
	}

	.keywords {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-8);
		margin: var(--space-13) 0;
	}

	.keyword {
		font-size: 0.75rem;
		font-weight: 600;
		padding: var(--space-5) var(--space-13);
		border-radius: var(--radius-xl);
		border: 1px solid;
		background-color: var(--color-accent-light);
		color: var(--color-text);
	}

	.guidance {
		border-top: 1px solid var(--color-border);
		margin-top: var(--space-13);
		padding-top: var(--space-13);
	}

	.guidance-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-secondary);
		display: block;
		margin-bottom: var(--space-5);
	}

	.guidance-text {
		font-style: italic;
		line-height: 1.618;
	}
</style>
