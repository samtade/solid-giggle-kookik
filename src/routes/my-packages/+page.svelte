<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import BottomNav from '$lib/components/BottomNav.svelte';
	import { myPackages } from '$lib/stores/myPackages';
</script>

<svelte:head>
	<title>แพ็กเกจของฉัน - Princ Hospital</title>
</svelte:head>

<div class="page">
	<Header title="แพ็กเกจของฉัน" backHref="/" />

	<div class="content">
		{#if $myPackages.length === 0}
			<div class="packages-empty">
				<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
					<path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>
					<path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/>
					<path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/>
				</svg>
				<p>ยังไม่มีแพ็กเกจ</p>
				<a href="/" class="btn-primary">เลือกซื้อแพ็กเกจ</a>
			</div>
		{:else}
			<div class="my-packages-list">
				{#each $myPackages as pkg}
					<a href="/my-packages/{pkg.id}" class="my-package-card">
						<h3 class="my-package-title">{pkg.packageName}</h3>
						<p class="my-package-branch">{pkg.branchName}</p>
						<div class="my-package-validity">
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<circle cx="12" cy="12" r="10"></circle>
								<polyline points="12 6 12 12 16 14"></polyline>
							</svg>
							<span>ใช้ได้ถึง {pkg.validUntil}</span>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</div>

	<BottomNav />
</div>
