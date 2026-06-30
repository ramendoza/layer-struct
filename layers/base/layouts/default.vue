<script setup lang="ts">
const activeModules = useActiveModules()

const allRoutes = [
  {to: '/', label: 'Home', module: 'base'},
  {to: '/users', label: 'Usuarios', module: 'admin'},
  {to: '/apps', label: 'Aplicaiones', module: 'console'},
]

const menuItems = computed(() => {
  return allRoutes.filter(item =>
    item.module === 'base' || activeModules.includes(item.module)
  )
})
</script>

<template>
  <div>
    <header>
      <nav>
        <ul>
          <li v-for="item in menuItems" :key="item.to">
            <NuxtLink :to="item.to">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </header>
    <slot/>
    <footer>Footer común</footer>
  </div>
</template>

<style scoped>
/* estilos simples */
.app {
  font-family: sans-serif;
}

header {
  background: #f0f0f0;
  padding: 1rem;
}

nav ul {
  list-style: none;
  display: flex;
  gap: 1rem;
}

main {
  padding: 1rem;
}
</style>