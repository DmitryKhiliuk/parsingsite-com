'use client'

import {useEffect} from 'react'
import {useSearchParams} from 'next/navigation'
import {captureUtmSource} from '@/utils/utmSource'

export function UtmSourceCapture() {
    const searchParams = useSearchParams()

    useEffect(() => {
        captureUtmSource()
    }, [searchParams])

    return null
}
