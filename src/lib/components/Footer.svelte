<footer class="footer">
	<div class="footer-inner container">
		<div class="footer-links">
			<a href="/privacy">Privacy</a>
			<a href="/learn">About Nine Star Ki</a>
		</div>
		<p class="copyright">&copy; {new Date().getFullYear()} Nine Star Ki Calculator</p>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--color-border);
		padding: var(--space-34) 0;
		margin-top: var(--space-89);
	}

	.footer-inner {
		text-align: center;
	}

	.footer-links {
		display: flex;
		justify-content: center;
		gap: var(--space-34);
		margin-bottom: var(--space-13);
	}

	.footer-links a {
		font-size: 0.875rem;
		color: var(--color-text-secondary);
		text-decoration: none;
	}

	.footer-links a:hover {
		color: var(--color-primary);
	}

	.copyright {
		font-size: 0.8125rem;
		color: var(--color-text-secondary);
	}
</style>
