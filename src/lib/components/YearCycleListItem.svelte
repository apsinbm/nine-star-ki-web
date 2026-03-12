<script lang="ts">
	interface Props {
		year: number;
		cycleNumber: number;
		cycleName: string;
		season: string;
		isCurrentYear?: boolean;
		href: string;
	}

	const { year, cycleNumber, cycleName, season, isCurrentYear = false, href }: Props = $props();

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

	const seasonColor = $derived(seasonColorMap[season] || 'var(--color-accent)');
</script>

<a {href} class="list-item" class:current={isCurrentYear} style={isCurrentYear ? `border-left-color: ${seasonColor}` : ''}>
	<span class="year">{year}</span>
	<span class="badge" style="background-color: {seasonColor}">{cycleNumber}</span>
	<span class="name">{cycleName}</span>
	<span class="chevron">›</span>
</a>

<style>
	.list-item {
		display: flex;
		align-items: center;
		padding: var(--space-13) var(--space-21);
		border-bottom: 1px solid var(--color-border);
		text-decoration: none;
		color: var(--color-text);
		transition: background-color 0.15s ease;
		border-left: 4px solid transparent;
	}

	.list-item:hover {
		background-color: var(--color-surface);
	}

	.list-item.current {
		background-color: var(--color-accent-light);
	}

	.year {
		width: 60px;
		font-family: var(--font-sans);
		font-weight: 600;
		font-size: 1.125rem;
		flex-shrink: 0;
	}

	.badge {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		color: white;
		margin-right: var(--space-13);
		flex-shrink: 0;
		font-size: 0.875rem;
	}

	.name {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.chevron {
		color: var(--color-text-secondary);
		font-size: 1.25rem;
		flex-shrink: 0;
		margin-left: var(--space-8);
	}
</style>
