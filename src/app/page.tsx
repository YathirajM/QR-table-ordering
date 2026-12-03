'use client'

import dynamic from 'next/dynamic'

const PortalPage = dynamic(() => import('@/app/portal/page').then(mod => mod.default), {
  ssr: false,
})

export default function HomePage() {
  return <PortalPage />
}