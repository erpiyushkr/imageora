export type SupportedInputFormat =
    | 'jpg'
    | 'jpeg'
    | 'png'
    | 'webp'
    | 'avif'
    | 'gif'
    | 'unknown'

export type SupportedOutputFormat = 'jpg' | 'png' | 'webp' | 'avif'

export type OptimizerMode = 'balanced' | 'smallest' | 'quality' | 'strict-form'

export interface ImageMetadata {
    fileName: string
    extension: string
    mimeType: string
    bytes: number
    width: number | null
    height: number | null
    dpi: number | null
    hasTransparency: boolean | null
    isAnimated: boolean | null
}

export interface OptimizerRequirements {
    outputFormat?: SupportedOutputFormat
    width?: number
    height?: number
    minBytes?: number
    maxBytes?: number
    dpi?: number
    keepAspectRatio: boolean
    mode: OptimizerMode
    backgroundColor?: string
}

export interface OptimizerOutput {
    blob: Blob
    fileName: string
    metadata: ImageMetadata
    strategyId: string
    warnings: string[]
}

export interface ParsedRequirement {
    requirements: OptimizerRequirements
    confidence: number
    source: 'manual' | 'preset' | 'deterministic-parser' | 'browser-model'
    warnings: string[]
}
