<template>
  <header class="received-page-header">
    <div class="header-content">
      <h1>Received Invitations</h1>
      <p>Discover and join workspaces you've been invited to.</p>
    </div>
  </header>
</template>

<style scoped>
.received-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 8px 0;
}
.header-content h1 {
  margin: 0;
  color: var(--color-content);
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.8px;
  line-height: 1.3;
}
.header-content p {
  margin: 7px 0 0;
  color: var(--color-muted);
  font-size: 13px;
  line-height: 1.6;
}
@media (max-width: 640px) {
  .header-content h1 { font-size: 23px; }
  .header-content p { font-size: 12px; }
}
</style>
