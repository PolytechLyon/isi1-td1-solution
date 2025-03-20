<script setup lang="ts">
import { Ref, ref, watchEffect } from "vue";
import { useTodoList } from "../composables/useTodoList.ts";

const { confirmEditItem, cancelEditItem, editedItem } = useTodoList();
const todoItemText = ref(editedItem?.value?.text);
const input: Ref<HTMLInputElement | undefined> = ref();

function edit() {
  todoItemText.value && confirmEditItem(todoItemText.value);
}

function cancel() {
  cancelEditItem();
}

watchEffect(() => {
  todoItemText.value = editedItem?.value?.text;
  input?.value?.focus();
});

</script>

<template>
  <div>
    <label for="edit-todo-item-text">Edit todo item</label>
    <input
        id="edit-todo-item-text"
        v-model="todoItemText"
        @keyup.enter="edit"
        @keyup.esc="cancel"
        ref="input" />
    <button @click="edit">Edit</button>
    <button @click="cancel">Cancel</button>
  </div>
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
