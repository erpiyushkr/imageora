import React from 'react'

export function WorkspaceLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex gap-6">
            <aside className="w-[320px] hidden lg:block">{/* Settings panel placeholder */}</aside>
            <section className="flex-1">{children}</section>
            <aside className="w-[280px] hidden xl:block">{/* Right tools / previews */}</aside>
        </div>
    )
}
