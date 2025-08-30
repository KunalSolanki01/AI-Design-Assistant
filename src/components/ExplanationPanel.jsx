import { motion } from 'framer-motion'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Type, Palette, Layout, Heart } from 'lucide-react'

const explanationIcons = {
  typography: Type,
  colors: Palette,
  layout: Layout,
  mood: Heart
}

export default function ExplanationPanel({ design }) {
  if (!design) {
    return (
      <Card className="w-full h-full">
        <CardHeader className="pb-8">
          <CardTitle className="text-3xl">AI Design Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-xl">
            Generate a design to see detailed explanations of AI decisions
          </p>
        </CardContent>
      </Card>
    )
  }

  const explanationEntries = Object.entries(design.explanation)

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <Card className="w-full h-full">
        <CardHeader className="pb-8">
          <CardTitle className="text-3xl">AI Design Insights</CardTitle>
          <p className="text-xl text-muted-foreground">
            Understanding the reasoning behind each design choice
          </p>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {explanationEntries.map(([key, explanation], index) => {
              const Icon = explanationIcons[key] || Type
              return (
                <AccordionItem key={key} value={key}>
                  <AccordionTrigger className="text-left text-xl py-6">
                    <div className="flex items-center gap-4">
                      <Icon className="h-7 w-7 text-primary" />
                      <span className="capitalize font-medium">{key}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-lg text-muted-foreground leading-relaxed p-4"
                    >
                      {explanation}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </CardContent>
      </Card>
    </motion.div>
  )
}