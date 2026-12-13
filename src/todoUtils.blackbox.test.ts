import { addTodo, countDone } from "./todoUtils";
import type { Todo } from "./todoUtils";

// Black box tests. We only look at inputs and outputs, not the code inside.
// Test IDs match testing/black-box-testing.md

describe("addTodo equivalence partitioning", () => {
  it("TC-01 empty text is not added", () => {
    expect(addTodo([], "")).toEqual([]);
  });

  it("TC-02 text with only spaces is not added", () => {
    expect(addTodo([], "   ")).toEqual([]);
  });

  it("TC-03 normal text is added as a new todo", () => {
    const result = addTodo([], "Buy milk");
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe("Buy milk");
    expect(result[0].done).toBe(false);
  });

  it("TC-04 spaces around the text are removed", () => {
    const result = addTodo([], "  Buy milk  ");
    expect(result[0].text).toBe("Buy milk");
  });
});

describe("boundary value analysis", () => {
  it("TC-05 one letter is the shortest text that gets added", () => {
    const result = addTodo([], "a");
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe("a");
  });

  it("TC-06 count is 0 when no todos are done", () => {
    const todos: Todo[] = [
      { id: 1, text: "Buy milk", done: false },
      { id: 2, text: "Walk the dog", done: false },
    ];
    expect(countDone(todos)).toBe(0);
  });

  it("TC-07 count matches the list size when all todos are done", () => {
    const todos: Todo[] = [
      { id: 1, text: "Buy milk", done: true },
      { id: 2, text: "Walk the dog", done: true },
      { id: 3, text: "Write tests", done: true },
    ];
    expect(countDone(todos)).toBe(3);
  });
});

describe("adding to a list that already has todos", () => {
  it("TC-08 two todos added one after the other get different ids", () => {
    let todos: Todo[] = [];
    todos = addTodo(todos, "Buy milk");
    todos = addTodo(todos, "Walk the dog");
    expect(todos).toHaveLength(2);
    expect(todos[0].id).not.toBe(todos[1].id);
  });
});
