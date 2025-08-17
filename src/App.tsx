import React from "react";
import { InputField } from "./components/InputField";
import { DataTable, type Column } from "./components/DataTable";

type Person = { id: string; name: string; role: string; age: number };

const data: Person[] = [
  { id: "1", name: "Aarav", role: "Engineer", age: 27 },
  { id: "2", name: "Diya", role: "Designer", age: 24 },
  { id: "3", name: "Karthik", role: "Manager", age: 31 },
];

const columns: Column<Person>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "role", header: "Role", sortable: true },
  { key: "age", header: "Age", sortable: true },
];

export function App() {
  const [value, setValue] = React.useState("");

  return (
    <div className="min-h-screen p-8 sm:p-10 text-gray-800">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="space-y-3">
          <h1 className="text-4xl font-heading font-bold tracking-tight text-primary-dark">
            InputField – Pro UI
          </h1>
          <p className="text-gray-600">
            Modern, rounded, glowing focus, with clear/password controls.
          </p>
          <div className="rounded-pro bg-white border border-gray-200 p-6 shadow-soft">
            <InputField
              label="Your name"
              placeholder="Type here..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              helperText="This is a helper text"
              variant="filled"
              size="md"
              clearable
            />
            <p className="mt-3 text-sm text-gray-600">
              Live value:{" "}
              <span className="font-medium text-primary">
                {value || "—"}
              </span>
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-3xl font-heading font-semibold tracking-tight text-primary-dark">
            DataTable – Pro UI
          </h2>
          <div className="rounded-pro bg-white border border-gray-200 shadow-soft overflow-hidden">
            <DataTable<Person>
              data={data}
              columns={columns}
              selectable
              rowKey={(row) => row.id}
              onRowSelect={(rows) => console.log("Selected rows", rows)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
