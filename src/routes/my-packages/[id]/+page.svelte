<script lang="ts">
	import { page } from '$app/stores';
	import Header from '$lib/components/Header.svelte';
	import QRCode from '$lib/components/QRCode.svelte';
	import CheckList from '$lib/components/CheckList.svelte';
	import { myPackages } from '$lib/stores/myPackages';
	import { getBranch, getPackage } from '$lib/stores/data';
	import { showToast } from '$lib/stores/toast';

	let pkgId = $derived(Number($page.params.id));
	let myPkg = $derived($myPackages.find(p => p.id === pkgId));
	let packageInfo = $derived(myPkg ? getPackage(myPkg.branchId, myPkg.packageId) : undefined);
	let branchInfo = $derived(myPkg ? getBranch(myPkg.branchId) : undefined);

	function copyCode() {
		if (myPkg) {
			navigator.clipboard.writeText(myPkg.code);
			showToast('คัดลอกรหัสแล้ว');
		}
	}
</script>

<svelte:head>
	<title>{myPkg?.packageName || 'รายละเอียดแพ็กเกจ'} - Princ Hospital</title>
</svelte:head>

{#if myPkg && branchInfo}
	<div class="page">
		<Header title="รายละเอียดแพ็กเกจ" backHref="/my-packages" />

		<div class="content" style="padding-bottom: 20px;">
			<div class="owned-package-card">
				<h1 class="owned-package-title">{myPkg.packageName}</h1>
				<p class="owned-package-branch">{myPkg.branchName}</p>

				<div class="qr-section">
					<QRCode text={myPkg.code} size={200} />
					<p class="qr-instruction">แสดง QR Code นี้ที่เคาน์เตอร์โรงพยาบาล</p>
				</div>

				<div class="redemption-code">
					<span class="code-label">รหัสแลกใช้บริการ</span>
					<div class="code-box">
						<span class="code-value">{myPkg.code}</span>
						<button class="copy-btn" onclick={copyCode} aria-label="คัดลอกรหัส">
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
								<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
							</svg>
						</button>
					</div>
				</div>

				<div class="validity-box">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<circle cx="12" cy="12" r="10"></circle>
						<polyline points="12 6 12 12 16 14"></polyline>
					</svg>
					<span>ใช้ได้ถึง {myPkg.validUntil}</span>
				</div>
			</div>

			<div class="how-to-use">
				<h3>วิธีใช้งาน</h3>
				<ul class="steps-list">
					<li>
						<span class="step-number">1</span>
						<div class="step-content">
							<strong>นัดหมายล่วงหน้า</strong>
							<p>โทรติดต่อโรงพยาบาลเพื่อนัดวันเข้ารับบริการ</p>
						</div>
					</li>
					<li>
						<span class="step-number">2</span>
						<div class="step-content">
							<strong>แสดง QR Code หรือรหัส</strong>
							<p>แสดงหน้าจอนี้ที่เคาน์เตอร์ลงทะเบียน</p>
						</div>
					</li>
					<li>
						<span class="step-number">3</span>
						<div class="step-content">
							<strong>รับบริการ</strong>
							<p>เข้ารับบริการตามแพ็กเกจที่ซื้อ</p>
						</div>
					</li>
				</ul>
			</div>

			<div class="contact-section">
				<h3>ติดต่อโรงพยาบาล</h3>
				<div class="hospital-address">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2">
						<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
						<circle cx="12" cy="10" r="3"/>
					</svg>
					<span>{branchInfo.address}</span>
				</div>
				<div class="contact-info">
					<a href="tel:{branchInfo.phone.replace(/-/g, '')}" class="contact-btn">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2">
							<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
						</svg>
						<span>{branchInfo.phone}</span>
					</a>
					<a href={branchInfo.googleMapsUrl} target="_blank" class="contact-btn">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
							<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
							<circle cx="12" cy="10" r="3"/>
						</svg>
						<span>แผนที่</span>
					</a>
				</div>

				<div class="owned-map-container" style="margin-top: 16px;">
					<iframe
						title="Google Map"
						width="100%"
						height="200"
						style="border:0; border-radius: 12px;"
						allowfullscreen
						loading="lazy"
						src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q={branchInfo.lat},{branchInfo.lng}&zoom=15">
					</iframe>
				</div>
			</div>

			{#if packageInfo}
				<div class="package-info-section" style="margin-bottom: 20px;">
					<h3>รายการในแพ็กเกจ</h3>
					<CheckList items={packageInfo.items} />
				</div>
			{/if}
		</div>
	</div>
{:else}
	<div class="page">
		<Header backHref="/my-packages" title="ไม่พบแพ็กเกจ" />
		<div class="content">
			<p>ไม่พบแพ็กเกจที่ต้องการ</p>
		</div>
	</div>
{/if}
