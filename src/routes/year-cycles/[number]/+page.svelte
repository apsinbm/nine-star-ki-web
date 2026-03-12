<script lang="ts">
	import { page } from '$app/state';
	import { Card, YearCycleCard, Button } from '$lib/components';
	import { getYearCycleData } from '$lib/calculator/year-cycle-calculator';
	import type { StarNumber } from '$lib/types';

	const cycleNumber = $derived(parseInt(page.params.number) as StarNumber);
	const cycle = $derived(getYearCycleData(cycleNumber));
	const calendarYear = $derived(page.url.searchParams.get('year'));
	const profileParam = $derived(page.url.searchParams.get('profile'));
</script>

<svelte:head><title>{cycle ? cycle.name : 'Year Cycle'} — Nine Star Ki</title></svelte:head>

<div class="page container">
	{#if cycle}
		<a href="/year-cycles{profileParam ? `?profile=${encodeURIComponent(profileParam)}` : ''}" class="back-link">← Back to all cycles</a>
		<YearCycleCard {cycle} showSolarYear={!!calendarYear} solarYear={calendarYear ? parseInt(calendarYear) : undefined} />
	{:else}
		<Card><p>Cycle not found.</p></Card>
	{/if}
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }
	.back-link { display: inline-block; margin-bottom: var(--space-21); font-size: 0.875rem; color: var(--color-text-secondary); }
	.back-link:hover { color: var(--color-primary); }
	@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
</style>
