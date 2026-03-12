<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { Card, Button, StarCircle, YearCycleCard } from '$lib/components';
	import { getStarMetadata, getCombination } from '$lib/data';
	import { getCurrentYearCycle } from '$lib/calculator/year-cycle-calculator';
	import type { NineStarKiProfile, StarNumber } from '$lib/types';

	let profile: NineStarKiProfile | null = $state(null);
	let parseError = $state(false);

	$effect(() => {
		try {
			const raw = page.url.searchParams.get('profile');
			if (raw) profile = JSON.parse(raw);
			else parseError = true;
		} catch { parseError = true; }
	});

	const yearMeta = $derived(profile ? getStarMetadata(profile.yearStar) : null);
	const monthMeta = $derived(profile ? getStarMetadata(profile.monthStar) : null);
	const energeticMeta = $derived(profile ? getStarMetadata(profile.energeticStar) : null);
	const combination = $derived(profile ? getCombination(profile.yearStar, profile.monthStar, profile.energeticStar) : null);
	const currentCycle = $derived(profile ? getCurrentYearCycle(profile.principalStar as StarNumber) : null);

	function formatDate(d: string | Date) {
		const date = typeof d === 'string' ? new Date(d) : d;
		return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
	}

	async function shareProfile() {
		if (!profile || !yearMeta || !monthMeta || !energeticMeta) return;
		const text = [
			'My Nine Star Ki Energy Profile',
			'',
			`Main Number: ${profile.yearStar} - ${yearMeta.description}`,
			`Emotional Self: ${profile.monthStar} - ${monthMeta.description}`,
			`Life Challenge: ${profile.energeticStar} - ${energeticMeta.description}`,
			combination ? `\nIn Healthy Expression: ${combination.healthy}` : '',
			'',
			'Discover yours at Nine Star Ki Calculator',
		].join('\n');
		if (navigator.share) {
			await navigator.share({ title: 'My Nine Star Ki Profile', text });
		} else {
			await navigator.clipboard.writeText(text);
			alert('Profile copied to clipboard!');
		}
	}
</script>

<svelte:head>
	<title>Your Energy Profile — Nine Star Ki Calculator</title>
</svelte:head>

<div class="page container">
	{#if parseError || !profile}
		<Card><p class="error-text">Profile data not found. <a href="/">Calculate your profile</a></p></Card>
	{:else}
		<h1 class="page-title">Your Personal Energy Profile</h1>

		<!-- Three Stars -->
		<Card>
			<div class="stars-row">
				<div class="star-col">
					<StarCircle star={profile.yearStar} label="Main Number" />
				</div>
				<div class="star-col">
					<StarCircle star={profile.monthStar} label="Emotional Self" />
				</div>
				<div class="star-col">
					<StarCircle star={profile.energeticStar} />
					<span class="sub-label">Life Challenge</span>
					<span class="sub-label">& True Calling</span>
				</div>
			</div>
		</Card>

		<Card>
			<h3>Birth Information</h3>
			<p>Birth Date: {formatDate(profile.birthDate)}</p>
		</Card>

		{#if yearMeta}
		<Card>
			<h3>Your Main Number Details</h3>
			<h4>{yearMeta.description}</h4>
			<div class="detail-row"><span class="label">Element:</span> {yearMeta.element}</div>
			<div class="detail-row"><span class="label">Direction:</span> {yearMeta.direction}</div>
			<div class="detail-row"><span class="label">Characteristics:</span></div>
			<ul class="char-list">{#each yearMeta.characteristics as c}<li>{c}</li>{/each}</ul>
		</Card>
		{/if}

		{#if monthMeta}
		<Card>
			<h3>Your Emotional Self Details</h3>
			<h4>{monthMeta.description}</h4>
			<div class="detail-row"><span class="label">Element:</span> {monthMeta.element}</div>
			<div class="detail-row"><span class="label">Direction:</span> {monthMeta.direction}</div>
			<div class="detail-row"><span class="label">Characteristics:</span></div>
			<ul class="char-list">{#each monthMeta.characteristics as c}<li>{c}</li>{/each}</ul>
		</Card>
		{/if}

		{#if energeticMeta}
		<Card>
			<h3>Your Life Challenge & True Calling</h3>
			<h4>{energeticMeta.description}</h4>
			<div class="detail-row"><span class="label">Element:</span> {energeticMeta.element}</div>
			<div class="detail-row"><span class="label">Direction:</span> {energeticMeta.direction}</div>
			<div class="detail-row"><span class="label">Characteristics:</span></div>
			<ul class="char-list">{#each energeticMeta.characteristics as c}<li>{c}</li>{/each}</ul>
		</Card>
		{/if}

		{#if combination}
		<Card>
			<h3>Your Combined Profile</h3>
			<div class="detail-row"><span class="label">In Healthy Expression:</span></div>
			<p>{combination.healthy}</p>
			<div class="detail-row"><span class="label">Potential Challenges:</span></div>
			<p>{combination.unhealthy}</p>
		</Card>
		{/if}

		{#if currentCycle}
		<section class="year-cycle-section">
			<h2 class="text-center">Your Current Energy Cycle</h2>
			<p class="text-center text-secondary cycle-intro">Each year, your life moves through a distinct rhythm in a repeating energy cycle. Awareness of this flow helps you make better decisions.</p>
			<YearCycleCard cycle={currentCycle} showSolarYear solarYear={profile.solarYear} />
			<div class="cycle-actions">
				<Button href="/year-cycles?profile={encodeURIComponent(JSON.stringify(profile))}" variant="primary">
					View All Years in Your Cycle
				</Button>
			</div>
		</section>
		{/if}

		<div class="actions">
			<button class="share-btn" onclick={shareProfile}>Share My Profile</button>
			<Button onclick={() => goto('/')} variant="secondary">Discover Another Profile</Button>
		</div>
	{/if}
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }
	.page-title { text-align: center; margin-bottom: var(--space-34); }

	.stars-row {
		display: flex;
		justify-content: space-around;
		padding: var(--space-13) 0;
	}

	.star-col {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.sub-label {
		font-size: 0.6875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-align: center;
		line-height: 1.3;
	}

	h3 { margin-bottom: var(--space-8); }
	h4 { color: var(--color-accent); margin: var(--space-8) 0; }
	p { line-height: 1.618; margin-bottom: var(--space-8); }

	.detail-row {
		margin-top: var(--space-13);
	}

	.label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-secondary);
	}

	.char-list {
		list-style: none;
		padding-left: var(--space-13);
		margin-top: var(--space-5);
	}

	.char-list li::before {
		content: '• ';
		color: var(--color-accent);
	}

	.error-text { color: var(--color-error); }
	.error-text a { color: var(--color-accent); text-decoration: underline; }

	.year-cycle-section {
		margin: var(--space-34) 0;
	}

	.cycle-intro {
		margin-bottom: var(--space-21);
	}

	.cycle-actions {
		margin-top: var(--space-13);
	}

	.actions {
		display: flex;
		flex-direction: column;
		gap: var(--space-13);
		margin-top: var(--space-21);
	}

	.share-btn {
		padding: var(--space-13) var(--space-34);
		border-radius: var(--radius-xl);
		border: 2px solid var(--color-accent);
		background: transparent;
		color: var(--color-accent);
		font-family: var(--font-sans);
		font-weight: 600;
		font-size: 1rem;
		cursor: pointer;
		min-height: 52px;
		transition: all 0.2s;
	}

	.share-btn:hover { background-color: var(--color-accent-light); }

	.text-center { text-align: center; }
	.text-secondary { color: var(--color-text-secondary); }

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(8px); }
		to { opacity: 1; transform: translateY(0); }
	}
</style>
