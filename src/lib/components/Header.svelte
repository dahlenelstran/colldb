<script lang="ts">
    export let title = '';
    export let title_info = '';
    export let back_link= '';
    export let back_desc= '';
    export let forward_1 = '';
    export let forward_2 = '';
    export let forward_3 = '';
    export let desc_1 = '';
    export let desc_2 = '';
    export let desc_3 = '';
</script>

<div class="page-header">
    <a class="nav-back-frame" href={back_link}>
        <div class="nav-back-box">
            <div class="SW-num">&lt;</div>
            <div class="nav-back-desc">{back_desc}</div>
        </div>
    </a>
    <span class="filter-drop">
        filters
    </span>
    <div class="titlebox">
        <span class="title">
            {title}
        </span>
        <span class="title-info">
            {title_info}
        </span>
    </div>
    <div class="nav-forward-frame">
        <div class="nav-forward">
            <a class="linktab" href={forward_1}>
                <div class="linktab-desc">
                    {desc_1}
                    <div class="SW-num">&gt;</div>
                </div>
            </a>
            <a class="linktab" href={forward_2}>
                <div class="linktab-desc">
                    {desc_2}
                    <div class="SW-num">&gt;</div>
                </div>
            </a>
            {#if forward_3}
            <a class="linktab" href={forward_3}>
                <div class="linktab-desc">
                    {desc_3}
                    <div class="SW-num">&gt;</div>
                </div>
            </a>
            {/if}
        </div>
    </div>
</div>