<script setup lang="ts">
defineProps<{workspaces: {id:number;name:string}[]}>()
const selected = defineModel<number|null>({required:true})
const emit = defineEmits<{create:[]}>()
</script>
<template>
  <section class="selector-row">
    <div class="selector-panel" :class="{'needs-selection': selected === null}">
      <div class="selector-info"><div class="selector-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></svg></div><div><label for="invitation-workspace">Select a Workspace <span>*</span></label><p id="workspace-help">Choose a workspace to view and manage its invitations.</p></div></div>
      <div class="select-wrap"><select id="invitation-workspace" v-model="selected" aria-describedby="workspace-help" required><option :value="null" disabled>Choose a workspace...</option><option v-for="workspace in workspaces" :key="workspace.id" :value="workspace.id">{{ workspace.name }}</option></select><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div>
    </div>
    <button class="create-button" type="button" :disabled="selected === null" @click="emit('create')"><span aria-hidden="true">＋</span> Create Invitation</button>
  </section>
</template>
<style scoped>
.selector-row{display:flex;align-items:center;gap:18px}.selector-panel{display:flex;align-items:center;gap:20px;flex:1;min-width:0;padding:16px;border:1px solid #fff;border-radius:17px;background:#ffffffa8;box-shadow:0 5px 20px #4f46e50c}.needs-selection{border-color:#a78bfa;box-shadow:0 0 0 3px #8b5cf615}.selector-info{display:flex;align-items:center;gap:12px;flex:1}.selector-icon{display:grid;place-items:center;width:44px;height:44px;flex-shrink:0;border-radius:12px;background:linear-gradient(145deg,#fff,#d8c6ff);color:#7c3aed;box-shadow:0 3px 12px #7c3aed20}.selector-icon svg{width:25px;height:25px}label{font-size:14px;font-weight:700;color:var(--color-content)}label span{color:var(--color-error)}p{font-size:11px;color:var(--color-muted);margin-top:4px}.select-wrap{position:relative;flex:1;min-width:180px}.select-wrap select{appearance:none;width:100%;height:48px;padding:0 40px 0 16px;border:1px solid #c4b5fd;border-radius:12px;background:#ffffffc9;color:var(--color-content);font-size:13px;font-weight:600;cursor:pointer}.select-wrap svg{position:absolute;right:13px;top:15px;width:18px;height:18px;pointer-events:none;color:var(--color-muted)}
.create-button {
  flex-shrink: 0;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #8b5cf6, #4f46e5);
  color: white;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: 0 5px 14px #4f46e530;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.create-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 22px #4f46e550;
  filter: brightness(1.08);
}
.create-button:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: 0 3px 8px #4f46e530;
}
.create-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}
.create-button span { font-size: 17px; margin-right: 5px; }
button:focus-visible,select:focus-visible{outline:2px solid var(--color-primary);outline-offset:3px}:global([data-theme='dark']) .selector-panel{background:#1e293bb3;border-color:#475569}:global([data-theme='dark']) .needs-selection{border-color:#a78bfa}:global([data-theme='dark']) select{background:#111827;border-color:#6555a0}:global([data-theme='dark']) .selector-icon{background:#373063;color:#c4b5fd}@media(max-width:1250px){.selector-panel{flex-wrap:wrap}.selector-info,.select-wrap{flex-basis:100%}}@media(max-width:640px){.selector-row{flex-direction:column;align-items:stretch;gap:10px}}
</style>
