<script lang="ts">
    import "$lib/assets/css/global.css";
    import type { PageData } from './$types';
    export let data: PageData;
</script>

<div class="container">

<span>
    <div>
        <h4>Number of Shelves:</h4>
        <input type="range" id="shelves" name="shelves" min="1" max="10" />
    </div>
    <div>
        Number of Figures: {data.figs.length}
        Figures per Shelf: 
    </div>
</span>


</div>