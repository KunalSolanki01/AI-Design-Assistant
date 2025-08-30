import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Image, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DesignPreview({ design }) {
  const handleDownload = async () => {
    if (!design) return
    
    try {
      const response = await fetch(design.designUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${design.theme.replace(/\s+/g, '-').toLowerCase()}-${design.type}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  if (!design) {
    return (
      <Card className="w-full h-full flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <Image className="h-24 w-24 mx-auto mb-6 opacity-50" />
          <p className="text-2xl">Your generated design will appear here</p>
        </div>
      </Card>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center justify-between pb-8">
          <CardTitle className="text-3xl">Generated Design</CardTitle>
          <Button variant="outline" className="h-14 px-8 text-lg" onClick={handleDownload}>
            <Download className="h-6 w-6 mr-3" />
            Download
          </Button>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg overflow-hidden">
            <img
              src={design.designUrl}
              alt={`${design.type} design for ${design.theme}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=${encodeURIComponent(design.theme)}`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-sm font-medium">{design.theme}</p>
              <p className="text-xs opacity-80 capitalize">{design.type}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}