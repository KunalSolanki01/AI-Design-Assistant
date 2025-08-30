import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles } from 'lucide-react'

export default function InputForm({ onGenerate, isLoading }) {
  const [theme, setTheme] = useState('')
  const [type, setType] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (theme && type) {
      onGenerate(theme, type)
    }
  }

  return (
    <Card className="w-full h-full">
      <CardHeader className="pb-8">
        <CardTitle className="flex items-center gap-4 text-3xl">
          <Sparkles className="h-10 w-10 text-primary" />
          AI Design Generator
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-4">
            <label className="text-xl font-medium">Design Theme</label>
            <Input
              placeholder="e.g., Tech Conference Poster"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              disabled={isLoading}
              className="h-16 text-xl"
            />
          </div>
          
          <div className="space-y-4">
            <label className="text-xl font-medium">Design Type</label>
            <Select value={type} onValueChange={setType} disabled={isLoading}>
              <SelectTrigger className="h-16 text-xl">
                <SelectValue placeholder="Select design type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="poster" className="text-lg">Poster</SelectItem>
                <SelectItem value="logo" className="text-lg">Logo</SelectItem>
                <SelectItem value="banner" className="text-lg">Banner</SelectItem>
                <SelectItem value="social" className="text-lg">Social Media Post</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-16 text-xl" 
            disabled={!theme || !type || isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate Design'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}