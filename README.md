# React UI Components Assignment

This repository contains two reusable React components built with TypeScript and TailwindCSS, documented using Storybook. The components are designed for flexibility, accessibility, and responsive design.

## Components

### InputField
A flexible input component with support for multiple states, variants, sizes, and optional features. Features include:
- Text input with label and placeholder
- Helper text and error message
- States: disabled, invalid, loading
- Variants: filled, outlined, ghost
- Sizes: sm, md, lg
- Optional clear button and password toggle
- Light/dark theme support

**Props:**
```typescript
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

DataTable
A reusable data table component with:

Tabular data display

Column sorting

Row selection (single/multiple)

Loading state

Empty state handling

Props:

typescript
interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}
Usage Example:

jsx
const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

const data = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
];

<DataTable
  data={data}
  columns={columns}
  selectable
  onRowSelect={(rows) => console.log('Selected Rows:', rows)}
/>
Setup Instructions
Clone the repository:

bash
git clone https://github.com/yourusername/react-ui-components.git
cd react-ui-components
Install dependencies:

bash
npm install
Run the development server:

bash
npm start
Run Storybook:

bash
npm run storybook