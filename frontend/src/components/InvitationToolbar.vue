<script setup lang="ts">
type Filter = 'all'|'pending'|'accepted'|'revoked'|'expired'
defineProps<{counts:Record<Filter,number>}>()
const search=defineModel<string>('search',{required:true})
const filter=defineModel<Filter>('filter',{required:true})
const options:Filter[]=['all','pending','accepted','revoked','expired']
</script>
<template>
  <section class="toolbar"><div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input v-model="search" type="search" placeholder="Search by name or email..." aria-label="Search invitations"/></div><div class="filters" role="group" aria-label="Filter invitations"><button v-for="option in options" :key="option" type="button" :class="{active:filter===option}" :aria-pressed="filter===option" @click="filter=option">{{ option }} ({{ counts[option] }})</button></div></section>
</template>
<style scoped>
.toolbar{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.search{display:flex;align-items:center;gap:10px;flex:1;min-width:210px;max-width:420px;height:43px;padding:0 15px;border:1px solid #fff;border-radius:24px;background:#ffffffa8}.search svg{width:19px;height:19px;flex-shrink:0;color:var(--color-muted)}input{width:100%;min-width:0;background:transparent;outline:none;color:var(--color-content);font-size:12px}.search:focus-within{border-color:#a5b4fc;box-shadow:0 0 0 3px #6366f119}.filters{display:flex;gap:8px;margin-left:auto;flex-wrap:wrap}button{min-height:41px;padding:0 15px;border:1px solid #ffffffdf;border-radius:24px;background:#ffffff8c;color:var(--color-content);font-size:12px;font-weight:600;text-transform:capitalize;white-space:nowrap}button.active{background:linear-gradient(135deg,#8b5cf6,#4f46e5);color:white;box-shadow:0 4px 12px #4f46e533}button:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}:global([data-theme='dark']) .search,:global([data-theme='dark']) button{background:#1e293bb3;border-color:#475569}:global([data-theme='dark']) button.active{background:linear-gradient(135deg,#8b5cf6,#4f46e5)}@media(max-width:1250px){.search{max-width:none;flex-basis:100%}}@media(max-width:640px){.filters{margin-left:0}button{padding:0 10px;min-height:35px;font-size:11px}}
</style>
