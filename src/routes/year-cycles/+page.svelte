<script lang="ts">
	import { page } from '$app/state';
	import { Card, YearCycleListItem } from '$lib/components';
	import { getAllYearCycles, getCurrentSolarYear } from '$lib/calculator/year-cycle-calculator';
	import type { NineStarKiProfile, StarNumber } from '$lib/types';

	let profile: NineStarKiProfile | null = $state(null);

	$effect(() => {
		try {
			const raw = page.url.searchParams.get('profile');
			if (raw) profile = JSON.parse(raw);
		} catch {}
	});

	const currentSolarYear = getCurrentSolarYear(new Date());
	const birthYear = $derived(profile ? new Date(profile.birthDate).getFullYear() : 1990);
	const cycles = $derived(profile ? getAllYearCycles(profile.principalStar as StarNumber, birthYear, 10) : []);
</script>

<svelte:head><title>Year Cycles — Nine Star Ki</title></svelte:head>

<div class="page container">
	<h1>Your 9-Year Cycles</h1>
	{#if !profile}
		<Card><p>No profile data. <a href="/">Calculate your profile first</a>.</p></Card>
	{:else}
		<p class="intro">Your life moves through a repeating nine-year cycle. Each year carries a distinct energy. The current year is highlighted below.</p>
		<div class="list">
			{#each cycles as { calendarYear, cycleNumber, cycleData }}
				<YearCycleListItem
					year={calendarYear}
					{cycleNumber}
					cycleName={cycleData.name}
					season={cycleData.season}
					isCurrentYear={calendarYear === currentSolarYear}
					href="/year-cycles/{cycleNumber}?profile={encodeURIComponent(JSON.stringify(profile))}&year={calendarYear}"
				/>
			{/each}
		</div>
	{/if}
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }
	h1 { text-align: center; margin-bottom: var(--space-13); }
	.intro { text-align: center; color: var(--color-text-secondary); margin-bottom: var(--space-34); }
	.list { border-top: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; background: var(--color-surface); box-shadow: var(--shadow-md); }
	p a { color: var(--color-accent); text-decoration: underline; }
	@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
</style>
