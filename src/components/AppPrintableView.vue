<script setup lang="ts">
import { useTodoList } from "../composables/useTodoList.ts";

const { items } = useTodoList();
</script>

<template>
  <h1>Printable Todo List</h1>
  <router-link to="/">Editable list</router-link>
  <ul>
    <li v-for="item in items"
        :key="item.id" :class="item">{{ item.text }}</li>
  </ul>

</template>

<style scoped>

.done {
  text-decoration: line-through;
}

</style>
