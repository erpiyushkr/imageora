export type CompressionStrategyId =
    | 'jpeg-quality-search'
    | 'webp-quality-search'
    | 'resize-then-quality-search'
    | 'png-reencode'
    | 'format-conversion'

export interface CompressionAttempt {
    strategyId: CompressionStrategyId
    outputBytes: number
    passed: boolean
    warnings: string[]
}

export function isWithinTarget(
    outputBytes: number,
    minBytes?: number,
    maxBytes?: number,
) {
    if (typeof minBytes === 'number' && outputBytes < minBytes) {
        return false
    }

    if (typeof maxBytes === 'number' && outputBytes > maxBytes) {
        return false
    }

    return true
}
