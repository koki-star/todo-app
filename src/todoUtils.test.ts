import { createTodo, addTodo, countDone } from "./todoUtils";
import type { Todo } from "./todoUtils";

describe("createTodo statement coverage", () => {
  it("creates a todo object from the given text", () => {
    const todo = createTodo("Buy milk");

    expect(todo.text).toBe("Buy milk");
    expect(todo.done).toBe(false);
    expect(typeof todo.id).toBe("number");
  });
});

describe("addTodo branch coverage", () => {
  it("returns the list unchanged when the text is blank", () => {
    const todos: Todo[] = [];
    const result = addTodo(todos, "   ");

    expect(result).toEqual([]);
  });

  it("adds a new todo when the text is not blank", () => {
    const todos: Todo[] = [];
    const result = addTodo(todos, "Buy milk");

    expect(result).toHaveLength(1);
    expect(result[0].text).toBe("Buy milk");
    expect(result[0].done).toBe(false);
  });
});

describe("countDone loop coverage", () => {
  it("returns 0 when the list is empty (loop runs zero times)", () => {
    const todos: Todo[] = [];
    const result = countDone(todos);

    expect(result).toBe(0);
  });

  it("counts one finished todo (loop runs once)", () => {
    const todos: Todo[] = [{ id: 1, text: "Buy milk", done: true }];

    const result = countDone(todos);

    expect(result).toBe(1);
  });

  it("counts only the finished todos (loop runs several times)", () => {
    const todos: Todo[] = [
      { id: 1, text: "Buy milk", done: true },
      { id: 2, text: "Walk the dog", done: false },
      { id: 3, text: "Write tests", done: true },
    ];

    const result = countDone(todos);

    expect(result).toBe(2);
  });
});

// Final project: more white box tests (added by Yisakor)

describe("createTodo statement test after the DEF-01 fix", () => {
  it("gives a different id to each new todo", () => {
    const first = createTodo("Buy milk");
    const second = createTodo("Walk the dog");

    expect(second.id).not.toBe(first.id);
  });
});

describe("addTodo branch tests for the original list", () => {
  it("gives back the same list when the text is blank (true branch)", () => {
    const todos: Todo[] = [{ id: 1, text: "Buy milk", done: false }];
    const result = addTodo(todos, "");

    expect(result).toBe(todos);
  });

  it("does not change the original list when it adds (false branch)", () => {
    const todos: Todo[] = [];
    const result = addTodo(todos, "Buy milk");

    expect(todos).toHaveLength(0);
    expect(result).toHaveLength(1);
  });
});

describe("countDone loop test where the if is always false", () => {
  it("returns 0 when the loop runs but no todo is done", () => {
    const todos: Todo[] = [
      { id: 1, text: "Buy milk", done: false },
      { id: 2, text: "Walk the dog", done: false },
    ];

    expect(countDone(todos)).toBe(0);
  });
});
