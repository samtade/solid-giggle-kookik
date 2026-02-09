<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import Header from '$lib/components/Header.svelte';
	import CheckList from '$lib/components/CheckList.svelte';
	import ConditionList from '$lib/components/ConditionList.svelte';
	import { getBranch, getPackage } from '$lib/stores/data';
	import { cart } from '$lib/stores/cart';

	let branchId = $derived(Number($page.params.branchId));
	let packageId = $derived(Number($page.params.packageId));
	let branch = $derived(getBranch(branchId));
	let pkg = $derived(getPackage(branchId, packageId));

	let quantity = $state(1);
	let totalPrice = $derived(pkg ? pkg.price * quantity : 0);

	function decreaseQty() {
		if (quantity > 1) quantity--;
	}

	function increaseQty() {
		if (quantity < 10) quantity++;
	}

	function buyNow() {
		if (!pkg || !branch) return;

		cart.clear();
		cart.addItem({
			branchId: branch.id,
			packageId: pkg.id,
			packageName: pkg.name,
			branchName: branch.name,
			price: pkg.price,
			image: pkg.image
		}, quantity);

		const currentCart = $cart;
		if (currentCart) {
			goto(`/payment?cartId=${currentCart.id}`);
		}
	}
</script>

<svelte:head>
	<title>{pkg?.name || 'แพ็กเกจ'} - Princ Hospital</title>
</svelte:head>

{#if pkg && branch}
	<div class="page">
		<Header transparent={true} backHref="/branches/{branchId}" />

		<div class="content no-padding">
			<div class="package-hero">
				<img src={pkg.image} alt={pkg.name} class="package-hero-img">
			</div>

			<div class="package-detail-info">
				<span class="package-category-badge">{pkg.categoryName}</span>
				<h1>{pkg.name}</h1>
				<p class="package-branch">{branch.name}</p>

				<div class="package-price-section">
					<div class="price-info">
						<span class="price-old">฿{pkg.originalPrice.toLocaleString()}</span>
						<span class="price-new">฿{pkg.price.toLocaleString()}</span>
					</div>
					<span class="discount-badge large">-{pkg.discount}%</span>
				</div>

				<div class="package-section">
					<h3>รายละเอียด</h3>
					<div class="package-description">{pkg.description}</div>
				</div>

				<div class="package-section">
					<h3>รายการตรวจ</h3>
					<CheckList items={pkg.items} />
				</div>

				<div class="package-section">
					<h3>เงื่อนไขการใช้บริการ</h3>
					<ConditionList conditions={pkg.conditions} />
				</div>
			</div>
		</div>

		<div class="sticky-bottom">
			<div class="quantity-selector">
				<button class="qty-btn" onclick={decreaseQty}>-</button>
				<span class="qty-value">{quantity}</span>
				<button class="qty-btn" onclick={increaseQty}>+</button>
			</div>
			<button class="btn btn-primary btn-add-cart" onclick={buyNow}>
				ซื้อเลย ฿{totalPrice.toLocaleString()}
			</button>
		</div>
	</div>
{:else}
	<div class="page">
		<Header backHref="/" title="ไม่พบแพ็กเกจ" />
		<div class="content">
			<p>ไม่พบแพ็กเกจที่ต้องการ</p>
		</div>
	</div>
{/if}
