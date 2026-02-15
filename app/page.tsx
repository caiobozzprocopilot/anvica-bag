'use client'

import Hero from '@/components/Hero'
import FeaturedCollections from '@/components/FeaturedCollections'
import BestSellers from '@/components/BestSellers'
import TrustSection from '@/components/TrustSection'
import NewsletterSection from '@/components/NewsletterSection'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <TrustSection />
      <NewsletterSection />
    </>
  )
}
