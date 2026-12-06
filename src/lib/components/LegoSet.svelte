<script lang="ts">
    export let set_number= "Id";
    export let title = "Title";
    export let year = "Year";
    export let minifigs = "Minifigs";
    export let pieces = "Pieces";
    export let theme: string | undefined = undefined;
</script>

<a class="item-frame" href={`/lego/${set_number}`}>
    <span class="item-header">
        <span class="item-title">
            {title}
        </span>
        <span class="item-meta"><em>{year}</em></span>
    </span>
    <div class="item-infobox">
        <span class="item-info">
            <span class=SW-num>{set_number}</span>
        </span>
    </div>
</a>