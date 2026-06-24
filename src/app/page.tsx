const metadataItems = [
    ['Input', 'JPG, PNG, WebP, AVIF, GIF policy'],
    ['Target', 'Pixels, KB, format, DPI note'],
    ['Mode', 'Balanced, smallest, quality, strict form'],
    ['Output', 'Rename, details, download'],
]

export default function HomePage() {
    return (
        <main className="app-shell">
            <header className="topbar">
                <div>
                    <p className="eyebrow">Imageora</p>
                    <h1>Image Optimizer Workspace</h1>
                </div>
                <a className="docs-link" href="/docs">
                    Docs
                </a>
            </header>

            <section className="workspace-grid" aria-label="Optimizer workspace">
                <div className="panel upload-panel">
                    <p className="panel-label">Files</p>
                    <div className="drop-zone">
                        <strong>Drop images here</strong>
                        <span>Upload flow will read size, pixels, format, and support status.</span>
                    </div>
                </div>

                <div className="panel settings-panel">
                    <p className="panel-label">Requirements</p>
                    <label>
                        Width
                        <input type="number" placeholder="200" />
                    </label>
                    <label>
                        Height
                        <input type="number" placeholder="230" />
                    </label>
                    <label>
                        Max size KB
                        <input type="number" placeholder="50" />
                    </label>
                    <label>
                        Paste requirement text
                        <textarea placeholder="Paste form requirement here" />
                    </label>
                </div>

                <div className="panel output-panel">
                    <p className="panel-label">Output</p>
                    <div className="metadata-list">
                        {metadataItems.map(([label, value]) => (
                            <div className="metadata-row" key={label}>
                                <span>{label}</span>
                                <strong>{value}</strong>
                            </div>
                        ))}
                    </div>
                    <label>
                        Rename file
                        <input type="text" placeholder="photo_application" />
                    </label>
                    <button type="button">Download output</button>
                </div>
            </section>
        </main>
    )
}
