## Task -- pending
using this hook do something so that the value of the hook should not increase from 20 , and it should not go below the 0 

1. createRoot() creates a React Root. React then builds and manages a Virtual DOM (an in-memory representation of the UI) for that root.

2. When the application state changes, React creates a new Virtual DOM tree and compares it with the previous one to determine what has changed.

3. React compares the old and new Virtual DOM and updates only the changed parts of the Real DOM.

4. The Virtual DOM is a lightweight JavaScript representation of the Real DOM, organized as a tree of React elements.

5. React uses a process called Reconciliation to compare the previous and new Virtual DOM trees. The comparison process is known as Diffing.
It does NOT compare the Virtual DOM with the browser's Real DOM during reconciliation.

6. Some state updates depend on asynchronous operations such as network requests. React can schedule, batch, and prioritize these updates instead of applying every intermediate update immediately.

7. Modern React uses the React Fiber Reconciler, which replaced the older Stack Reconciler. Fiber supports scheduling, prioritization, pausing, resuming, and interrupting rendering work.

8. Reconciliation is the algorithm React uses to determine the minimum number of changes needed to update the Real DOM. Virtual DOM is the data structure used during this process, not the algorithm itself.

9. In React, not every state update is applied to the Real DOM immediately. React may batch multiple updates together to improve performance and keep the UI responsive.