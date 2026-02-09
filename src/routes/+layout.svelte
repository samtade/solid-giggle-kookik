<script lang="ts">
	import Toast from '$lib/components/Toast.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<div id="app">
	{@render children()}
</div>

<Toast />
