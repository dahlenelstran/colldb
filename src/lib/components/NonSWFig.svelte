<script lang="ts">
    export let id = "Id";
    export let name = "Name";
    export let image = "https://res.cloudinary.com/dxrq4f1v7/image/upload/q_auto/f_auto/v1781475194/IMG_6344_k5ck10.jpg";
    export let franchise = "Franchise";
    import { CldImage } from "svelte-cloudinary";
    import { roundImage } from "$lib/utils/roundImage"; 

    $: newImage = roundImage(image);
</script>

<a class="item-frame" href={`/nonswfigures/${id}`}>
    <span class="item-header">
        <span class="item-title">
            {name}
        </span>
    </span>
    <div class="item-infobox">
        <span class="item-info">
            {#if franchise === "DC"}
                <p> <img class = "item-png" src="logos/dc.png" alt="DC Logo"/> </p>
            {:else if franchise === "Marvel"}
                <p> <img class = "item-png" src="logos/marvel.png" alt="Marvel Logo"/> </p>
            {:else if franchise === "Buffy"}
                <p> <img class = "item-png" src="logos/buffy.png" alt="buffy Logo"/> </p>
            {:else if franchise === "The Walking Dead"}
                <p> <img class = "item-png" src="logos/twd.png" alt="TWD Logo"/> </p>
            {:else if franchise === "Halo"}
                <p> <img class = "item-png" src="logos/halo.png" alt="Halo Logo"/> </p>
            {:else}
                {franchise}
            {/if}
        </span>
    </div>
</a>