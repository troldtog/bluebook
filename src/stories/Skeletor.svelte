<script>
  // A Skeleton Decorator 
  const {children, lightingMode, dataTheme} = $props();
</script>
<div class={lightingMode} data-theme={dataTheme}>
  {@render children?.()}
</div>