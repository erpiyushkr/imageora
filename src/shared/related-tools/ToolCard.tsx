import React from 'react'

export function ToolCard({ title }: { title: string }) {
    return (
        <div className="p-3 border rounded bg-white">
            <div className="font-semibold">{title}</div>
        </div>
    )
}
