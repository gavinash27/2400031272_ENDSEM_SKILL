import React, { useReducer } from "react";

const studentsList = [
  { id: 31272, name: "Avinash" },
  { id: 30077, name: "Abhi" },
  { id: 30044, name: "Ravi" },
];

const initialState = studentsList.map((s) => ({
  ...s,
  status: "Not Marked",
}));

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return state.map((s) => ({ ...s, status: "Not Marked" }));

    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>Attendance App</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.status}</td>
              <td>
                <button onClick={() => dispatch({ type: "MARK_PRESENT", id: s.id })}>
                  Present
                </button>

                <button
                  onClick={() => dispatch({ type: "MARK_ABSENT", id: s.id })}
                  style={{ marginLeft: "5px" }}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => dispatch({ type: "RESET" })} style={{ marginTop: "10px" }}>
        Reset Attendance
      </button>
    </div>
  );
}
