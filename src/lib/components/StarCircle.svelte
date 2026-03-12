<script lang="ts">
	interface Props {
		star: number;
		label?: string;
		size?: 'sm' | 'md' | 'lg';
	}

	const { star, label, size = 'md' }: Props = $props();

	const starColors: Record<number, string> = {
		1: 'var(--star-1)', 2: 'var(--star-2)', 3: 'var(--star-3)',
		4: 'var(--star-4)', 5: 'var(--star-5)', 6: 'var(--star-6)',
		7: 'var(--star-7)', 8: 'var(--star-8)', 9: 'var(--star-9)',
	};

	const color = $derived(starColors[star] || 'var(--color-secondary)');
	const sizeMap = { sm: 48, md: 80, lg: 100 };
	const fontMap = { sm: 20, md: 32, lg: 40 };
	const px = $derived(sizeMap[size]);
	const fontSize = $derived(fontMap[size]);
</script>

<div class="star-circle-container" role="img" aria-label="Energy number {star}{label ? `, ${label}` : ''}">
	<div
		class="circle"
		style="
			width: {px}px;
			height: {px}px;
			background-color: {color};
			font-size: {fontSize}px;
		"
	>
		{star}
	</div>
	{#if label}
		<span class="label">{label}</span>
	{/if}
</div>

<style>
	.star-circle-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-8);
	}

	.circle {
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-sans);
		font-weight: 700;
		color: white;
		line-height: 1;
		box-shadow: var(--shadow-md);
		transition: transform 0.2s ease, box-shadow 0.2s ease;
	}

	.circle:hover {
		transform: scale(1.05);
		box-shadow: var(--shadow-lg);
	}

	.label {
		font-family: var(--font-sans);
		font-size: 0.6875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-align: center;
		line-height: 1.36;
	}
</style>
