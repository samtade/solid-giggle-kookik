<script lang="ts">
	import { page } from '$app/stores';
	import Header from '$lib/components/Header.svelte';
	import { getBranch, getPackagesByBranch } from '$lib/stores/data';

	let branchId = $derived(Number($page.params.branchId));
	let branch = $derived(getBranch(branchId));
	let selectedCategory = $state('all');
	let filteredPackages = $derived(getPackagesByBranch(branchId, selectedCategory));

	// Get unique categories from this branch's packages
	const categories = $derived(() => {
		if (!branch) return [{ id: 'all', name: 'ทั้งหมด' }];
		const uniqueCategories = [...new Set(branch.packages.map(p => p.category))];
		const categoryMap: Record<string, string> = {
			checkup: 'ตรวจสุขภาพ',
			vaccine: 'วัคซีน',
			dental: 'ทันตกรรม',
			beauty: 'ความงาม'
		};
		return [
			{ id: 'all', name: 'ทั้งหมด' },
			...uniqueCategories.map(cat => ({ id: cat, name: categoryMap[cat] || cat }))
		];
	});
</script>

<svelte:head>
	<title>{branch?.name || 'สาขา'} - Princ Hospital</title>
</svelte:head>

{#if branch}
	<div class="page">
		<Header transparent={true} backHref="/" />

		<div class="content no-padding">
			<div class="branch-hero">
				<img src={branch.image} alt={branch.name} class="branch-hero-img">
				<div class="branch-hero-overlay"></div>
				<div class="branch-hero-info">
					<h1>{branch.name}</h1>
					<p>{branch.address}</p>
				</div>
			</div>

			<div class="branch-info-card">
				<div class="info-row">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d6efd" stroke-width="2">
						<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
					</svg>
					<span>{branch.phone}</span>
				</div>
				<div class="info-row">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d6efd" stroke-width="2">
						<circle cx="12" cy="12" r="10"></circle>
						<polyline points="12 6 12 12 16 14"></polyline>
					</svg>
					<span>{branch.openHours}</span>
				</div>
			</div>

			<div class="package-categories">
				{#each categories() as cat}
					<button
						class="pkg-cat-chip"
						class:active={selectedCategory === cat.id}
						onclick={() => selectedCategory = cat.id}
					>
						{cat.name}
					</button>
				{/each}
			</div>

			<div class="package-list">
				{#each filteredPackages as pkg}
					<a href="/branches/{branch.id}/packages/{pkg.id}" class="package-card">
						<img src={pkg.image} alt={pkg.name} class="package-card-img">
						<div class="package-card-content">
							<span class="package-card-category">{pkg.categoryName}</span>
							<h3 class="package-card-title">{pkg.name}</h3>
							<div class="package-card-price">
								<span class="price-old">฿{pkg.originalPrice.toLocaleString()}</span>
								<span class="price-new">฿{pkg.price.toLocaleString()}</span>
								<span class="discount-badge">-{pkg.discount}%</span>
							</div>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</div>
{:else}
	<div class="page">
		<Header backHref="/" title="ไม่พบสาขา" />
		<div class="content">
			<p>ไม่พบสาขาที่ต้องการ</p>
		</div>
	</div>
{/if}
