<script lang="ts">
	import { toast } from '$lib/stores/toast';
</script>

{#if $toast}
	<div class="toast">{$toast}</div>
{/if}
