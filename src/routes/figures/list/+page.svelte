<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
    import SWFig from "$lib/components/SWFig.svelte";
    import Grid from "$lib/components/Grid.svelte";
    import Header from "$lib/components/Header.svelte";
</script>

<div class="container">

    <Header
        title = "Star Wars Figures"
        title_info = "{data.figs.length} total figures / {data.figs.filter(f => f.owned).length} owned ({data.figs.filter(f => f.owned).length / data.figs.length * 100}%)"
        back_link = "/figures"
        back_desc = "Figure Lines"
        forward_1 = "/figures/stats"
        desc_1 = "Statistics"
        forward_2 = "/figures/create"
        desc_2 = "Add a Figure"
    />

    <Grid>
        {#each data.figs as x}
        <SWFig
            id = {x.id}
            name = {x.name}
            media_source = {x.media_source}
            owned = {x.owned}
            line_title = {x.line_title}
            scale = {x.scale}
        />
        {/each}
    </Grid>
</div>