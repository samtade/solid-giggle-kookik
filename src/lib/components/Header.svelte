<script lang="ts">
	interface Props {
		title?: string;
		transparent?: boolean;
		backHref?: string;
	}

	let { title = '', transparent = false, backHref = '' }: Props = $props();
</script>

<header class="header" class:header-transparent={transparent}>
	<div class="header-content">
		{#if backHref}
			<a href={backHref} class="icon-btn back-btn" aria-label="ย้อนกลับ">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M19 12H5M12 19l-7-7 7-7"/>
				</svg>
			</a>
		{:else}
			<div style="width: 40px;"></div>
		{/if}

		{#if title}
			<h1 class="header-title">{title}</h1>
		{/if}

		<div style="width: 40px;"></div>
	</div>
</header>
