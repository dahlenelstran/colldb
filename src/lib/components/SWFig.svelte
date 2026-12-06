<script lang="ts">
    export let id = "Id";
    export let name = "Name";
    export let owned: boolean = false;
    export let media_source: string = "Media Source";
    export let line_title: string = "Line Title";
    export let scale: number = 3.75;
</script>

<a class="item-frame" href={`/figures/${id}`}>
    <div class="item-header">
        <div class="item-title">{name}</div>
        <span class="item-meta"><em>{line_title}</em></span>
    </div>
    <div class="item-fillbox">
        {#if owned}
            <span class="item-fill"></span>
        {/if}
    </div>
</a>

