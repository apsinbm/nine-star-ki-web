<script lang="ts">
	import { goto } from '$app/navigation';
	import { Card, Button, FibonacciSpiral } from '$lib/components';
	import { calculateProfile } from '$lib/calculator';

	let birthDate = $state('');
	let isCalculating = $state(false);
	let error = $state('');

	function handleCalculate() {
		if (!birthDate) { error = 'Please select your birth date'; return; }
		error = '';
		isCalculating = true;
		try {
			const profile = calculateProfile({ date: birthDate, time: '12:00', timezone: 'UTC' });
			const params = new URLSearchParams({ profile: JSON.stringify(profile) });
			goto(`/results?${params.toString()}`);
		} catch (e) {
			error = e instanceof Error ? e.message : 'Unable to calculate profile';
			isCalculating = false;
		}
	}
</script>

<svelte:head>
	<title>Nine Star Ki Calculator — Discover Your Energy Profile</title>
	<meta name="description" content="Calculate your Nine Star Ki profile using the traditional solar calendar method. Discover your three-number energy pattern for personality insights and life guidance." />
</svelte:head>

<div class="page container">
	<!-- Hero -->
	<section class="hero">
		<div class="hero-spiral">
			<FibonacciSpiral size={280} opacity={0.08} />
		</div>
		<h1>Discover Your<br />Energy Profile</h1>
		<p class="hero-sub">An ancient system that reveals your natural patterns — how you're wired, how you navigate life, and the rhythm of your personal cycles.</p>
	</section>

	<!-- Info Cards -->
	<Card>
		<h3>Your Personal Pattern</h3>
		<p>This system uses your birth date to reveal three numbers that describe your inner design — like a user manual for how you're wired and how you naturally move through life.</p>
		<p>Based on a traditional calendar method used for thousands of years to understand:</p>
		<ul class="bullet-list">
			<li><em>Your main character</em> — How you naturally show up in the world</li>
			<li><em>Your emotional self</em> — Your emotional core and decision-making style</li>
			<li><em>How others experience you</em> — Your outward expression and what you're moving toward</li>
		</ul>
	</Card>

	<Card>
		<h3>Living in Your Own Rhythm</h3>
		<p>Just as nature moves through seasons — a time to plant and a time to harvest — your life moves through cycles. This system reveals the rhythm of your own energy so you can make better decisions about career, relationships, and timing.</p>
		<p>Understanding these patterns helps you know when to act and when to wait. Work with your natural flow instead of against it.</p>
	</Card>

	<Card>
		<h3>Why This Calculator</h3>
		<p>Unlike most online calculators, this one uses the correct traditional calendar method (which starts in early February, not January 1st). That's why it actually works.</p>
		<p>Enter your birth date and discover your three-number pattern — your map for navigating life with less effort and better results.</p>
	</Card>

	<!-- Calculator -->
	<Card>
		<label class="date-label" for="birthdate">Birth Date</label>
		<input
			type="date"
			id="birthdate"
			bind:value={birthDate}
			max={new Date().toISOString().split('T')[0]}
			min="1900-01-01"
			class="date-input"
		/>
		{#if error}
			<p class="error">{error}</p>
		{/if}
	</Card>

	<Button onclick={handleCalculate} disabled={isCalculating}>
		{isCalculating ? 'Discovering...' : 'Discover My Profile'}
	</Button>
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }

	.hero {
		text-align: center;
		margin-bottom: var(--space-34);
		position: relative;
	}

	.hero-spiral {
		position: absolute;
		top: -40px;
		right: -20px;
		pointer-events: none;
		z-index: -1;
	}

	.hero h1 {
		font-size: 2.5rem;
		margin-bottom: var(--space-13);
	}

	.hero-sub {
		color: var(--color-text-secondary);
		font-size: 1.0625rem;
		max-width: 480px;
		margin: 0 auto;
	}

	h3 {
		margin-bottom: var(--space-8);
	}

	p {
		margin-bottom: var(--space-13);
	}

	p:last-child {
		margin-bottom: 0;
	}

	.bullet-list {
		list-style: none;
		padding: 0;
		margin: var(--space-8) 0 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.bullet-list li::before {
		content: '•  ';
		color: var(--color-accent);
	}

	.date-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-secondary);
		display: block;
		margin-bottom: var(--space-8);
	}

	.date-input {
		width: 100%;
		padding: var(--space-13);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background-color: var(--color-background);
		color: var(--color-text);
		font-family: var(--font-sans);
		font-size: 1.125rem;
		transition: border-color 0.2s;
	}

	.date-input:focus {
		outline: none;
		border-color: var(--color-accent);
		box-shadow: 0 0 0 3px var(--color-accent-light);
	}

	.error {
		color: var(--color-error);
		font-size: 0.875rem;
		margin-top: var(--space-8);
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(8px); }
		to { opacity: 1; transform: translateY(0); }
	}
</style>
