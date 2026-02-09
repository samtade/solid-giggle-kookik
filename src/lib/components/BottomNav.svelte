<script lang="ts">
	import { page } from '$app/stores';

	let currentPath = $derived($page.url.pathname);
</script>

<nav class="bottom-nav">
	<a href="/" class="nav-item" class:active={currentPath === '/'}>
		<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
			<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
		</svg>
		<span>หน้าแรก</span>
	</a>
	<a href="/my-packages" class="nav-item" class:active={currentPath.startsWith('/my-packages')}>
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>
			<path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/>
			<path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/>
		</svg>
		<span>แพ็กเกจของฉัน</span>
	</a>
</nav>
