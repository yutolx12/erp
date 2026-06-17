"use client"
import React from 'react'

type Column<T> = { key: keyof T; header: string }

export default function Table<T>({ columns, data }: { columns: Column<T>[]; data: T[] }) {
  return (
    <div className="bg-white border rounded">
      <table className="w-full table-auto">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={String(c.key)} className="text-left p-2 border-b">
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              {columns.map((c) => (
                <td key={String(c.key)} className="p-2 align-top">
                  {/* @ts-ignore */}
                  {String(row[c.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
