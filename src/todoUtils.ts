export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

// Each new todo gets the next number, so two todos never share an id.
// (Before, we used Date.now() and two todos made in the same millisecond got the same id. See DEF-01.)
let nextId = 1;

// Statement coverage: no branches, so one call runs every line.
export function createTodo(text: string): Todo {
  return { id: nextId++, text, done: false };
}

// Branch coverage: one if, two outcomes.
export function addTodo(todos: Todo[], text: string): Todo[] {
  const trimmed = text.trim();
  if (!trimmed) {
    return todos;
  }
  return [...todos, createTodo(trimmed)];
}

// Loop coverage: test with 0, 1, and several todos.
export function countDone(todos: Todo[]): number {
  let count = 0;
  for (const todo of todos) {
    if (todo.done) {
      count++;
    }
  }
  return count;
}
