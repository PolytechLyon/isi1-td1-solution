<script setup lang="ts">
import { onMounted, Ref, ref } from "vue";
import { useTodoList } from "../composables/useTodoList.ts";

const { addItem } = useTodoList();
const todoItemText = ref("");
const input: Ref<HTMLInputElement | undefined> = ref();

function create() {
  addItem(todoItemText.value);
  todoItemText.value = "";
}

onMounted(() => input.value?.focus());

</script>

<template>
  <label for="create-todo-item-text">Add todo item</label>
  <input
      id="create-todo-item-text"
      v-model="todoItemText"
      @keyup.enter="create"
      ref="input" />
  <button @click="create">Create</button>
</template>

<style scoped>

label {
  display: block;
}

input {
  width: 12em;
}

button {
  width: 6em;
  margin: 2px;
}

</style>
