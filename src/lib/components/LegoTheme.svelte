<script lang="ts">
    export let title = '';
    export let id= '';
    export let set_count = 0;
    export let min_year = 0;
    export let max_year = 0;
</script>

<a class="item-frame" href={`/lego/theme/${id}`}>
    <div class="item-header">
        <span class="item-title">
            {title}
        </span>
        <span class="item-meta"><em>{min_year} - {max_year}</em></span>
    </div>
    <span class="item-infobox">
        <span class="item-info">
            {#if set_count === 1}
                {set_count} set
            {:else}
                {set_count} sets
            {/if}
        </span>
    </span>
</a>