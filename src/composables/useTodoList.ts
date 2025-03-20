import { readonly, ref, Ref } from "vue";
import { TodoList, TodoListItem } from "../types.ts";

let lastId = 0;
const data: Ref<TodoList> = ref([]);
const items = readonly(data);
const theItemBeingEdited: Ref<TodoListItem | undefined> = ref();
const editedItem = readonly(theItemBeingEdited)


function addItem(text: string) {
    data.value = [...data.value, { text, id: lastId++ }];
}

function removeItem(id: number) {
    data.value = data.value.filter(i => i.id !== id);
}

function startEditItem(item: TodoListItem) {
    theItemBeingEdited.value = item;
}

function cancelEditItem() {
    theItemBeingEdited.value = undefined;
}

function confirmEditItem(text: string) {
    if (!theItemBeingEdited.value) {
        return;
    }
    theItemBeingEdited.value.text = text;
    theItemBeingEdited.value = undefined;
}

function toggleDoneItem(id: number) {
    const item = data.value.find(i => i.id === id);
    if (!item) {
        return;
    }
    item.done = !item.done;
}

export function useTodoList() {
    return {
        items,
        addItem,
        removeItem,
        toggleDoneItem,
        startEditItem,
        cancelEditItem,
        confirmEditItem,
        editedItem,
    }
}




