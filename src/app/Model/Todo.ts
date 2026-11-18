// The TP says: "a Todo is characterised by a name and a content".
// So the model is just a class with these two fields.
// We put it in the Model/ folder, next to Personne.ts, to follow your friends' structure.

// "export" lets other files import this class (the service and the component need it).
export class Todo {
  // The constructor receives the values when we write: new Todo('Shopping', 'Buy milk').
  // Writing "public" in front of a parameter is a TypeScript shortcut: it
  // automatically creates a property with the same name and assigns the value to it.
  // Same style as Personne.ts.
  constructor(
    // Short title of the todo. Default '' so we can also write new Todo().
    public name = '',
    // Longer description of the todo. Default '' for the same reason.
    public content = '',
    // Slide 9: the day of the week this todo belongs to ('Monday', 'Tuesday'...).
    // Default '' so the slide 8 code (new Todo(name, content)) still works unchanged.
    public day = '',
  ) {}
}
