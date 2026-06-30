<script setup lang="ts">
import {useCounterStore} from "../../base/stores/counter";

const counter = useCounterStore()
</script>

<template>
  <div>
    <h1>Panel de Administración</h1>
    <p>Esta es la vista de admin</p>
    <AdminComponent/>
    <br>
    <div>Current Count: {{ counter.count }}</div>
    <br>
    <button @click="counter.increment()">increment</button>
  </div>
</template>

<style scoped>

</style>