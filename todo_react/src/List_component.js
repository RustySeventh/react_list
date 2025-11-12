import { useState } from "react";

Todo = {
    id: Number,
    title: String,
    completed : Boolean
};

const InsertitemExample = () => {
    const [todos, setTodos] = useState<Todo[]>([
        {
            id: 1,
            title: "todo1",
            completed: true,
        },
        {
            id: 2,
            title: "todo2",
        }
    ]);

    const insertAfter = (id: Number, todo: Todo)
}