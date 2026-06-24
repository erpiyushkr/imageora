import React from 'react'

export function ToolLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="rounded-lg bg-white shadow-sm p-4">{children}</div>
    )
}
