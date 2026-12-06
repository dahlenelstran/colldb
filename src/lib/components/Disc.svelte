<script lang="ts">
    export let title = "Title";
    export let resolution = "Resolution";
    export let id = "Id";
    export let watched: boolean = false;
    export let type: string = "Type";
</script>

<a class="item-frame" href={`/movies_and_tv/${id}`}>
    <div class="item-header">
        <div class="item-title">
            {#if type === "Movie"}
                <i class="nf nf-md-movie_roll comp-icon"></i>{title}
            {:else}
                <i class="nf nf-md-television_classic comp-icon"></i>{title}
            {/if}
        </div>
        <div class="item-meta"><em>{resolution}</em></div>
    </div>
    <div class="item-fillbox">
        {#if watched}
            <span class="item-fill"></span>
        {/if}
    </div>
</a>