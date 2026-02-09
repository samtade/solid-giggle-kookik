<script lang="ts">
	import Toast from '$lib/components/Toast.svelte';
	import { loadData, isLoading } from '$lib/stores/data';
	import { onMount } from 'svelte';
	import '../app.css';

	let { children } = $props();

	onMount(() => {
		// FIXME: REPLACE THIS MOCK with IMPLEMENTATION
		loadData();
	});
</script>

{#if $isLoading}
	<div class="loading-screen">
		<div class="loading-spinner"></div>
		<p>กำลังโหลดข้อมูล...</p>
	</div>
{:else}
	<div id="app">
		{@render children()}
	</div>
{/if}

<Toast />
