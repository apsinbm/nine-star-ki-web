<script lang="ts">
	interface Props {
		size?: number;
		opacity?: number;
		class?: string;
	}

	const { size = 200, opacity = 0.12, class: className = '' }: Props = $props();
</script>

<svg
	class="fibonacci-spiral-svg {className}"
	viewBox="0 0 100 100"
	width={size}
	height={size}
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
	aria-hidden="true"
	style="opacity: {opacity}"
>
	<!-- Golden spiral approximation using quarter arcs -->
	<path
		d="M 61.8 0
		   A 61.8 61.8 0 0 1 100 61.8
		   A 38.2 38.2 0 0 1 61.8 100
		   A 23.6 23.6 0 0 1 38.2 76.4
		   A 14.6 14.6 0 0 1 52.8 61.8
		   A 9 9 0 0 1 61.8 70.8
		   A 5.6 5.6 0 0 1 56.2 76.4
		   A 3.4 3.4 0 0 1 52.8 73
		   A 2.1 2.1 0 0 1 54.9 70.8"
		stroke="var(--color-accent)"
		stroke-width="1"
		stroke-linecap="round"
	/>
</svg>

<style>
	.fibonacci-spiral-svg {
		transition: opacity 0.3s ease;
	}
</style>
