<script lang="ts">
	interface Props {
		title?: string;
		transparent?: boolean;
		backHref?: string;
		showProfile?: boolean;
	}

	let { title = '', transparent = false, backHref = '', showProfile = false }: Props = $props();
</script>

<header class="header" class:header-transparent={transparent}>
	<div class="header-content">
		{#if backHref}
			<a href={backHref} class="icon-btn back-btn" aria-label="ย้อนกลับ">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M19 12H5M12 19l-7-7 7-7"/>
				</svg>
			</a>
		{:else if showProfile}
			<img src="https://placehold.co/120x40/0d6efd/white?text=PRINC" alt="Princ Hospital" class="logo">
		{:else}
			<div style="width: 40px;"></div>
		{/if}

		{#if title}
			<h1 class="header-title">{title}</h1>
		{/if}

		{#if showProfile}
			<div class="header-actions">
				<a href="/my-packages" class="icon-btn" aria-label="แพ็กเกจของฉัน">
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
						<circle cx="12" cy="7" r="4"></circle>
					</svg>
				</a>
			</div>
		{:else}
			<div style="width: 40px;"></div>
		{/if}
	</div>
</header>
