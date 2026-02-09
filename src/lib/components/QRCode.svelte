<script lang="ts">
	interface Props {
		text: string;
		size?: number;
	}

	let { text, size = 200 }: Props = $props();

	const cellSize = 8;

	function generateQRPattern(text: string, cellCount: number): boolean[][] {
		const seed = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
		const pattern: boolean[][] = [];

		for (let y = 0; y < cellCount; y++) {
			pattern[y] = [];
			for (let x = 0; x < cellCount; x++) {
				const isPositionMarker =
					(x < 3 && y < 3) ||
					(x >= cellCount - 3 && y < 3) ||
					(x < 3 && y >= cellCount - 3);

				const value = (seed * (x + 1) * (y + 1)) % 10;
				pattern[y][x] = isPositionMarker || value > 4;
			}
		}
		return pattern;
	}

	let cells = $derived(Math.floor(size / cellSize));
	let pattern = $derived(generateQRPattern(text, cells));
</script>

<svg class="qr-code" width={size} height={size} viewBox="0 0 {size} {size}">
	{#each pattern as row, y}
		{#each row as filled, x}
			{#if filled}
				<rect x={x * cellSize} y={y * cellSize} width={cellSize} height={cellSize} fill="#000"/>
			{/if}
		{/each}
	{/each}
</svg>
