<script lang="ts">
	import { Card } from '$lib/components';
</script>

<svelte:head><title>Privacy Policy — Nine Star Ki Calculator</title></svelte:head>

<div class="page container">
	<h1>Privacy Policy</h1>
	<Card>
		<h3>Data Collection</h3>
		<p>This calculator runs entirely in your browser. No birth dates or calculation results are sent to any server. All processing happens locally on your device.</p>
	</Card>
	<Card>
		<h3>Cookies & Storage</h3>
		<p>We use localStorage only to save your theme preference (light/dark mode). No tracking cookies are used.</p>
	</Card>
	<Card>
		<h3>Analytics</h3>
		<p>We may use basic, privacy-respecting analytics to understand page visits. No personal data is collected or shared with third parties.</p>
	</Card>
	<Card>
		<h3>Contact</h3>
		<p>For questions about this policy, please visit <a href="https://www.makespaceformore.com" target="_blank" rel="noopener">makespaceformore.com</a>.</p>
	</Card>
</div>

<style>
	.page { animation: fadeIn 0.3s ease-out; }
	h1 { text-align: center; margin-bottom: var(--space-34); }
	h3 { margin-bottom: var(--space-8); }
	p { line-height: 1.618; margin-bottom: var(--space-8); }
	a { color: var(--color-accent); text-decoration: underline; }
	@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
</style>
