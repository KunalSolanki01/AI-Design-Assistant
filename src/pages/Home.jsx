import { useState } from 'react'
import Layout from '@/components/Layout'
import InputForm from '@/components/InputForm'
import DesignPreview from '@/components/DesignPreview'
import ExplanationPanel from '@/components/ExplanationPanel'
import { generateDesign } from '@/utils/mockApi'

export default function Home() {
  const [design, setDesign] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerate = async (theme, type) => {
    setIsLoading(true)
    try {
      const result = await generateDesign(theme, type)
      setDesign(result)
    } catch (error) {
      console.error('Failed to generate design:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Layout>
      <div className="lg:col-span-1">
        <InputForm onGenerate={handleGenerate} isLoading={isLoading} />
      </div>
      
      <div className="lg:col-span-1">
        <DesignPreview design={design} />
      </div>
      
      <div className="lg:col-span-1">
        <ExplanationPanel design={design} />
      </div>
    </Layout>
  )
}