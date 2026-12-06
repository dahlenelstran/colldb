<script lang="ts">
    export let photo = "Photo";
    export let date = "The Beginning of Time";
    export let desc: string | undefined = undefined;
</script>

<div class="time-block">
    <span class="time-photo-frame">
        <img class="time-photo" src={photo} alt={date}/>
    </span>
    <div class=time-info>
        <span class="time-date-frame">
            <span class="time-date">
                {date}
            </span>
        </span>
        {#if desc}
            <span class="time-desc-frame">
                <span class="time-desc">
                    {desc}
                </span>
            </span>
        {/if}
    </div>
</div>