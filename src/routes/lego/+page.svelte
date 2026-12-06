<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
    import LegoSet from '$lib/components/LegoSet.svelte';
    import Grid from '$lib/components/Grid.svelte';
    import Header from "$lib/components/Header.svelte";

    export let url: URL;
    let selectedYear = url?.searchParams.get('year') ?? '';
    let selectedTheme = url?.searchParams.get('theme') ?? '';
    let selectedLicense = url?.searchParams.get('license') ?? '';
    let search = url?.searchParams.get('search') ?? '';
</script>

<div class="container">

    <Header
        title = "Lego Sets"
        title_info = "{data.sets.length} total"
        back_link = "/"
        back_desc = "Home"
        forward_1 = "/lego/theme"
        desc_1 = "List of Themes"
        forward_2 = "/lego/stats"
        desc_2 = "Statistics"
        forward_3 = "/lego/create"
        desc_3 = "Add a LEGO Set"
    />
    
    <Grid>
        {#each data.sets as x}
        <LegoSet
            set_number = {x.set_number}
            title = {x.title}
            theme = {x.theme_title}
            year = {x.year}
            minifigs = {x.minifigs}
            pieces = {x.pieces}
        />
        {/each}
    </Grid>
</div>

<!-- Back from when I was doing filters lol 

    <form method="get" class="filters">
        <input type="text" name="search" placeholder="Search by Set Title..." bind:value={search} />

        <select name="year" bind:value={selectedYear}>
            <option value="">All Years</option>
            {#each data.yearOptions as year}
                <option value={year}>{year}</option>
            {/each}
        </select>

        <select name="theme" bind:value={selectedTheme}>
            <option value="">All Themes</option>
            {#each data.themeOptions as theme}
                <option value={theme.id}>{theme.title}</option>
            {/each}
        </select>

        <select name="license" bind:value={selectedLicense}>
            <option value="">All</option>
            <option value="true">Licensed</option>
            <option value="false">Non-Licensed</option>
        </select>

        <button type="reset" on:click={() => { selectedYear = ''; selectedTheme = ''; selectedLicense = ''; }}>Reset</button>
        <button type="submit">Search</button>
    </form>

-->