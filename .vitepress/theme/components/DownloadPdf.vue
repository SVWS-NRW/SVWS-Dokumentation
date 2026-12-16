<template>
  <button class="pdf-button" @click="downloadPdf">
    PDF herunterladen
  </button>
</template>

<script setup>
  function downloadPdf() {
    window.print()
  }
</script>

<style scoped>
  .pdf-button {
    padding: 10px 16px;
    border: 1px solid var(--vp-c-brand-1);
    border-radius: 8px;
    background: var(--vp-c-brand-1);
    color: white;
    cursor: pointer;
    font-weight: 600;
  }
</style>
