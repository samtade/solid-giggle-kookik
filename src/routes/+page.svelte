<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import BottomNav from '$lib/components/BottomNav.svelte';
	import { branches } from '$lib/stores/data';

	let selectedRegion = $state('all');

	const regions = $derived(() => {
		const uniqueRegions = [...new Set($branches.map(b => b.region))].filter(Boolean);
		return ['all', ...uniqueRegions];
	});

	const filteredBranches = $derived(() => {
		if (selectedRegion === 'all') return $branches;
		return $branches.filter(b => b.region === selectedRegion);
	});
</script>

<svelte:head>
	<title>Princ Hospital - Health Packages</title>
</svelte:head>

<div class="page">
	<Header />

	<div class="content">
		<div class="hero-banner">
			<div class="hero-overlay"></div>
			<div class="hero-text">
				<h1>สุขภาพดี เริ่มต้นที่นี่</h1>
				<p>เลือกแพ็กเกจตรวจสุขภาพจากโรงพยาบาลในเครือ Princ</p>
			</div>
		</div>

		<div class="region-filter">
			{#each regions() as region}
				<button
					class="region-chip"
					class:active={selectedRegion === region}
					onclick={() => selectedRegion = region}
				>
					{region === 'all' ? 'ทั้งหมด' : region}
				</button>
			{/each}
		</div>

		<div class="section">
			<h2 class="section-title">เลือกสาขา ({filteredBranches().length})</h2>
			<div class="branch-list">
				{#each filteredBranches() as branch}
					<a href="/branches/{branch.id}" class="branch-card">
						<img src={branch.image} alt={branch.name} class="branch-card-img">
						<div class="branch-card-info">
							<h3 class="branch-card-name">{branch.name}</h3>
							<p class="branch-card-address">{branch.address}</p>
							<div class="branch-card-meta">
								<span class="package-count">{branch.packages.length} แพ็กเกจ</span>
							</div>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</div>

	<BottomNav />
</div>
