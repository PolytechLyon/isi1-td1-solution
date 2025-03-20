export interface TodoListItem {
    id: number;
    text: string;
    done?: boolean;
}

export type TodoList = TodoListItem[];
