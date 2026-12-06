<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
    import NonSWFig from "$lib/components/NonSWFig.svelte";
    import Grid from "$lib/components/Grid.svelte";
    import Header from "$lib/components/Header.svelte";
</script>

<div class="container">

    <Header
        title = "Non-Star Wars Figures"
        title_info = "{data.figs.length} total"
        back_link = "/"
        back_desc = "Home"
        forward_1 = "/nonswfigs/display"
        desc_1 = "DC Displays"
        forward_2 = "/nonswfigs/stats"
        desc_2 = "Statistics"
        forward_3 = "/nonswfigs/create"
        desc_3 = "Add a figure"
    />

    <Grid>
        {#each data.figs as x}
        <NonSWFig
            id = {x.id}
            name = {x.name}
            franchise = {x.franchise}
        />
        {/each}
    </Grid>
</div>