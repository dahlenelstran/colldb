<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
    import LegoTheme from '$lib/components/LegoTheme.svelte';
    import Grid from '$lib/components/Grid.svelte';
    import Header from "$lib/components/Header.svelte";

    let sortBy: 'alpha' | 'count' = 'alpha';

    $: sortedThemes = [...data.themes].sort((a, b) => {
        if (sortBy === 'alpha') {
            return a.theme_title.localeCompare(b.theme_title);
        } else if (sortBy === 'count') {
            return b.set_count - a.set_count;
        }
        return 0;
    });
</script>

<div class="container">

    <Header
        title = "Lego Themes"
        title_info = "{data.themes.length} total"
        back_link = "/lego"
        back_desc = "All Sets"
        forward_1 = "/lego/stats"
        desc_1 = "Statistics"
        forward_2 = "/lego/edit"
        desc_2 = "Add a LEGO Set"
    />

    <!-- <label>
        Sort by:
        <select bind:value={sortBy}>
            <option value="alpha">Alphabetical</option>
            <option value="count">Number of Sets</option>
        </select>
    </label> -->

    <Grid>
        {#each sortedThemes as theme}
            <LegoTheme
                title={theme.theme_title}
                id={theme.theme_id}
                set_count={theme.set_count}
                min_year={theme.min_year}
                max_year={theme.max_year}
            />
        {/each}
    </Grid>
</div>