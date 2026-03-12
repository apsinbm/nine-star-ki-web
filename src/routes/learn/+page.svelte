<script lang="ts">
	import { Card, FibonacciSpiral } from '$lib/components';
	import { STAR_METADATA } from '$lib/data/star-metadata';
</script>

<svelte:head>
	<title>Learn Nine Star Ki — Ancient Energy System</title>
	<meta name="description" content="Learn about the Nine Star Ki system — an ancient method for understanding personality, energy cycles, and life guidance based on the solar calendar." />
</svelte:head>

<div class="page container">
	<section class="hero">
		<FibonacciSpiral size={200} opacity={0.06} class="hero-spiral" />
		<h1>Understanding Nine Star Ki</h1>
		<p class="intro">An ancient system of self-knowledge based on the rhythms of the solar calendar, the five elements, and the nine energy archetypes.</p>
	</section>

	<Card>
		<h3>What is Nine Star Ki?</h3>
		<p>Nine Star Ki is a traditional system of understanding personality and life cycles based on the Chinese solar calendar. It uses your birth date to calculate three numbers that describe different aspects of your nature.</p>
		<p>The system is rooted in the same principles as feng shui, the I Ching, and traditional Chinese medicine — the interplay of yin and yang, the five elements, and the eight trigrams.</p>
	</Card>

	<Card>
		<h3>The Three Numbers</h3>
		<p><strong>Principal Star (Year Star)</strong> — Your fundamental character. This is your core nature, the deepest layer of who you are. It's determined by your birth year according to the solar calendar (which begins around February 4, not January 1).</p>
		<p><strong>Month Star</strong> — Your emotional and inner self. This reveals how you process emotions, make decisions, and relate to others in intimate settings. It's determined by your birth month.</p>
		<p><strong>Energetic Star</strong> — How others experience you. This is your outward expression, the energy you project, and often points to both your life challenge and your true calling.</p>
	</Card>

	<Card>
		<h3>The Five Elements</h3>
		<p>Each star is associated with one of five elements that describe its fundamental quality:</p>
		<div class="elements-grid">
			<div class="element"><span class="element-icon">💧</span><strong>Water</strong><br/>Wisdom, depth, flexibility</div>
			<div class="element"><span class="element-icon">🌍</span><strong>Earth</strong><br/>Nurture, stability, groundedness</div>
			<div class="element"><span class="element-icon">🌿</span><strong>Wood</strong><br/>Growth, initiative, vitality</div>
			<div class="element"><span class="element-icon">🔥</span><strong>Fire</strong><br/>Illumination, passion, clarity</div>
			<div class="element"><span class="element-icon">⚙️</span><strong>Metal</strong><br/>Leadership, refinement, joy</div>
		</div>
	</Card>

	<Card>
		<h3>The Nine Stars</h3>
		<div class="stars-list">
			{#each Object.values(STAR_METADATA) as star}
				<div class="star-item">
					<div class="star-badge" style="background-color: var(--star-{star.number})">{star.number}</div>
					<div>
						<strong>{star.description}</strong>
						<span class="star-detail">{star.element} · {star.direction} · {star.keywords.join(', ')}</span>
					</div>
				</div>
			{/each}
		</div>
	</Card>

	<Card>
		<h3>The Nine-Year Cycle</h3>
		<p>Beyond your personality profile, Nine Star Ki reveals a repeating nine-year cycle that governs the rhythm of your life. Each year carries a distinct energy — from hibernation and planning through growth, harvest, and celebration.</p>
		<p>Understanding where you are in this cycle helps you make better decisions about when to launch new projects, when to rest, and when to step into the spotlight.</p>
	</Card>

	<Card>
		<h3>The Solar Calendar</h3>
		<p>Nine Star Ki uses the traditional solar calendar, not the Western Gregorian calendar. The solar year begins at Li Chun (Start of Spring), which falls around February 4 each year. If you were born before this date, your year star belongs to the previous year.</p>
		<p>This is why many online calculators get it wrong — they use January 1 as the year boundary, which can give incorrect results for people born in January or early February.</p>
	</Card>
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }
	.hero { text-align: center; margin-bottom: var(--space-34); position: relative; }
	.hero :global(.hero-spiral) { position: absolute; top: -30px; left: -20px; pointer-events: none; z-index: -1; }
	.intro { color: var(--color-text-secondary); max-width: 480px; margin: 0 auto; }
	h3 { margin-bottom: var(--space-8); }
	p { line-height: 1.618; margin-bottom: var(--space-13); }
	p:last-child { margin-bottom: 0; }
	.elements-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-13); margin-top: var(--space-13); }
	.element { text-align: center; padding: var(--space-13); border-radius: var(--radius-lg); background: var(--color-background); font-size: 0.875rem; line-height: 1.5; }
	.element-icon { font-size: 1.5rem; display: block; margin-bottom: var(--space-5); }
	.stars-list { display: flex; flex-direction: column; gap: var(--space-13); margin-top: var(--space-13); }
	.star-item { display: flex; align-items: center; gap: var(--space-13); }
	.star-badge { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 0.875rem; flex-shrink: 0; }
	.star-detail { display: block; font-size: 0.8125rem; color: var(--color-text-secondary); }
	@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
</style>
