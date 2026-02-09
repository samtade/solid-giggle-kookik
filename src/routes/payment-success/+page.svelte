<script lang="ts">
	let orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
</script>

<svelte:head>
	<title>ชำระเงินสำเร็จ - Princ Hospital</title>
</svelte:head>

<div class="page">
	<div class="success-content">
		<div class="success-icon">
			<svg width="80" height="80" viewBox="0 0 24 24" fill="#22c55e">
				<circle cx="12" cy="12" r="11" fill="#22c55e"/>
				<path d="M9 12l2 2 4-4" stroke="white" stroke-width="2" fill="none"/>
			</svg>
		</div>
		<h1 class="success-title">ชำระเงินสำเร็จ!</h1>
		<p class="success-message">ขอบคุณที่ใช้บริการ<br>แพ็กเกจของคุณพร้อมใช้งานแล้ว</p>
		<div class="success-order-id">
			<span>หมายเลขคำสั่งซื้อ</span>
			<strong>{orderId}</strong>
		</div>
		<div class="success-actions">
			<a href="/my-packages" class="btn-primary">ดูแพ็กเกจของฉัน</a>
			<a href="/" class="btn-secondary">กลับหน้าหลัก</a>
		</div>
	</div>
</div>
