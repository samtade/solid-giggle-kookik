<script lang="ts">
	interface Props {
		conditions: string[];
	}

	let { conditions }: Props = $props();
</script>

<ul class="condition-list">
	{#each conditions as condition}
		<li>{condition}</li>
	{/each}
</ul>
