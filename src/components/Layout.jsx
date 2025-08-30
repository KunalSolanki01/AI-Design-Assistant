import { motion } from 'framer-motion'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-6">
            AI Design Assistant
          </h1>
          <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
            Generate beautiful designs with transparent AI explanations. 
            Understand every design decision and learn from AI insights.
          </p>
        </motion.header>
        
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 w-full h-full"
        >
          {children}
        </motion.main>
      </div>
      <Footer />
    </div>
  )
}