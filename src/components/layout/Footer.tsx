import React from 'react'

export function Footer() {
    return (
        <footer className="w-full border-t bg-white">
            <div className="max-w-[1200px] mx-auto px-4 py-6 text-sm text-slate-500">
                © {new Date().getFullYear()} Imageora — Everything Your Images Need.
            </div>
        </footer>
    )
}
