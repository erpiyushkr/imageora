import type {
    OptimizerOutput,
    OptimizerRequirements,
} from '../types'

export interface OptimizeImageWorkerRequest {
    file: File
    requirements: OptimizerRequirements
}

export interface OptimizeImageWorkerResponse {
    ok: boolean
    output?: OptimizerOutput
    error?: string
}

export {}
