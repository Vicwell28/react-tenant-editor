import { useState } from 'react'
import DeviceToggle, { type DeviceType } from './DeviceToggle'

interface PreviewFrameProps {
  subdomain: string
  slug: string
  refreshKey?: number
  device?: DeviceType
  onDeviceChange?: (device: DeviceType) => void
}

const deviceSizes: Record<DeviceType, { width: number; height: number }> = {
  mobile: { width: 375, height: 812 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
}

const ASTRO_URL = import.meta.env.VITE_ASTRO_URL ?? 'http://localhost:4321'

export default function PreviewFrame({ subdomain, slug, refreshKey = 0, device = 'desktop', onDeviceChange }: PreviewFrameProps) {
  const [internalDevice, setInternalDevice] = useState<DeviceType>(device)
  const activeDevice = onDeviceChange ? device : internalDevice
  const handleDeviceChange = onDeviceChange ?? setInternalDevice

  const { width, height } = deviceSizes[activeDevice]
  const url = `${ASTRO_URL}/${slug}?tenant=${subdomain}&preview=true&t=${refreshKey}`

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between px-4 pt-3">
        <DeviceToggle current={activeDevice} onChange={handleDeviceChange} />
        <span className="text-xs text-gray-400">{width}×{height}</span>
      </div>
      <div className="flex-1 bg-gray-100 flex items-start justify-center overflow-auto pb-4">
        <div
          className="transition-all duration-300 shadow-2xl rounded-xl overflow-hidden bg-white"
          style={{ width, minHeight: height }}
        >
          <iframe
            key={refreshKey}
            src={url}
            title="Preview"
            className="w-full h-full border-0"
            style={{ minHeight: height }}
          />
        </div>
      </div>
    </div>
  )
}
