import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { DataTable, type Column } from './DataTable'

type Person = { id: string; name: string; country: string; age: number }

const meta = {
  title: 'Components (New UI)/DataTable',
  component: DataTable<Person>,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Card-style data table with gradient header, sorting, and selection.' } },
  },
  tags: ['autodocs'],
  args: {
    onRowSelect: fn(),
  }
} satisfies Meta<typeof DataTable<Person>>
export default meta
type Story = StoryObj<typeof meta>

const data: Person[] = [
  { id: '1', name: 'JACK', country: 'USA', age: 37 },
  { id: '2', name: 'Niks', country: 'India', age: 30 },
  { id: '3', name: 'NIVE', country: 'UAE', age: 22 },
  { id: '4', name: 'LARA', country: 'RUSSIA', age: 27 },
]

const columns: Column<Person>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'country', header: 'Country', sortable: true },
  { key: 'age', header: 'Age', sortable: true },
]

export const Default: Story = {
  args: { data, columns, rowKey: (r) => r.id }
}

export const Loading: Story = {
  args: { data: [], columns, rowKey: (r) => r.id, loading: true }
}

export const Empty: Story = {
  args: { data: [], columns, rowKey: (r) => r.id }
}

export const SelectableMultiple: Story = {
  args: { data, columns, rowKey: (r) => r.id, selectable: true, selectionMode: 'multiple' }
}

export const SelectableSingle: Story = {
  args: { data, columns, rowKey: (r) => r.id, selectable: true, selectionMode: 'single' }
}
