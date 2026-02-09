<script lang="ts">
	interface Props {
		items: string[];
	}

	let { items }: Props = $props();
</script>

<ul class="check-list">
	{#each items as item}
		<li>{item}</li>
	{/each}
</ul>
