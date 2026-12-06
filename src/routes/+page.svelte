<script lang="ts">
    import "$lib/assets/css/global.css";
    import Timeline from "$lib/components/Timeline.svelte";
    import TimelineL from "$lib/components/TimelineL.svelte";
    import TimelineR from "$lib/components/TimelineR.svelte";
</script>

<div class="container">

  <div class="head-frame">
    <div class="head-box">
      <div class="head-info">
        Welcome to
      </div>
      <div class="head-title">
        Dahlen's Collection
      </div>
      <div class="head-info">
        This is a site for me to track and get statistics on my collection :)
      </div>
    </div>
  </div>

  <div>
    <h1>A Timeline of my collection can be found below!</h1>
  </div>

  <Timeline>
    <TimelineL
      photo = "timeline/FrontWall.JPG"
      date = "April 20, 2026"
      desc = "Most recent update, This is a photo of the main wall in my living room, with my SW figures and majority of my SW Legos. This was taken approximately 1 year after I moved into this room."
    />
    <TimelineR
      photo = "timeline/BackWall.JPG"
      date = "April 20, 2026"
      desc = "This is a photo of the back wall in my living room. This contains my DC Multiverse figures, VHS and Video Game Collection, and my Non-SW Lego."
    />
  </Timeline>
</div>