<script setup lang="ts">
import { TodoListItem } from "../types.ts";
import { useTodoList } from "../composables/useTodoList.ts";

const props = defineProps<{ item: TodoListItem }>();
const { removeItem, toggleDoneItem, startEditItem} = useTodoList();

function remove() {
  removeItem(props.item.id);
}

function toggleCheck() {
  toggleDoneItem(props.item.id);
}

function edit() {
  startEditItem(props.item);
}

</script>

<template>
  <li>
    <span>{{ item.text }}</span>
    <input type="checkbox" :checked="item.done" @change="toggleCheck">
    <button @click="edit">Edit</button>
    <button @click="remove">Remove</button>
  </li>
</template>

<style scoped>

li {
  span {
    display: inline-block;
    width: 15em;
  }

  button {
    width: 6em;
    margin: 2px;
  }
}
</style>
