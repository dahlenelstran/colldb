<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
    import Disc from '$lib/components/Disc.svelte';
    import Header from "$lib/components/Header.svelte";
    import Grid from '$lib/components/Grid.svelte';

    // Filters

    export let url: URL;
    let selectedType = url?.searchParams.get('type') ?? '';
    let selectedRes = url?.searchParams.get('resolution') ?? '';
    let selectedFranchise = url?.searchParams.get('franchise') ?? '';
    let selectedWatched = url?.searchParams.get('watched') ?? '';
    let selectedLabel = url?.searchParams.get('label') ?? '';
    let selectedSteel = url?.searchParams.get('steelbook') ?? '';
    let search = url?.searchParams.get('search') ?? '';
    let selectRandom = url?.searchParams.has('random');
</script>

<div class="container">

    <Header
        title = "Movies and TV Shows"
        title_info = "{data.discs.length} total"
        back_link = "/"
        back_desc = "Home"
        forward_1 = "/movies_and_tv/stats"
        desc_1 = "Statistics"
        forward_2 = "/figures/create"
        desc_2 = "Add a DVD"
    />

    <Grid>
        {#each data.discs as x}

        <Disc
            title={x.title}
            resolution={x.resolution}
            id={x.id}
            watched={x.watched}
            type={x.type}
            label={x.label}
            steelbook={x.steelbook}
        />
        {/each}
    </Grid>
</div>



    <!-- <form method="get" class="filters">
        <div>
            <label for="type">Type:</label>
            <select name="type" id="type" bind:value={selectedType}>
                <option value="">All</option>
                {#each data.types ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
            <label for="resolution">Resolution:</label>
            <select name="resolution" id="resolution" bind:value={selectedRes}>
                <option value="">All</option>
                {#each data.resolutions ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
            <label for="franchise">Franchise:</label>
            <select name="franchise" id="franchise" bind:value={selectedFranchise}>
                <option value="">All</option>
                {#each data.franchises ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
            <label for="watched">Watched:</label>
            <select name="watched" id="watched" bind:value={selectedWatched}>
                <option value="">All</option>
                {#each data.watchedOptions ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
            <label for="label">Label:</label>
            <select name="label" id="label" bind:value={selectedLabel}>
                <option value="">All</option>
                {#each data.labels ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
            <label for="steelbook">Steelbook:</label>
            <select name="steelbook" id="steelbook" bind:value={selectedSteel}>
                <option value="">All</option>
                {#each data.steelbooks ?? [] as t}
                <option value={t}>{t}</option>
                {/each}
            </select>
        </div>
        <input type="checkbox" name="random" bind:checked={selectRandom} />Pick Random
        <input type="text" name="search" placeholder="Search by title..." bind:value={search} />
        <button type="submit">Search</button>
        <button type="reset" onclick={() => { selectedType = ''; }}>Reset</button>
    </form> -->