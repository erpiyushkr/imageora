import React from 'react'

export function Navbar() {
    return (
        <header className="w-full bg-white shadow-sm">
            <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full" aria-hidden />
                    <span className="font-semibold">Imageora</span>
                </div>
                <nav>
                    <ul className="flex gap-4 text-sm text-slate-600">
                        <li>Tools</li>
                        <li>Docs</li>
                        <li>About</li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}
