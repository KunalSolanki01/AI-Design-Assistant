import { Card, CardContent } from '@/components/ui/card'
import { Linkedin, Users } from 'lucide-react'

export default function Footer() {
  const teamMembers = [
    {
      name: "Kunal Solanki",
      role: "Team Leader",
      linkedin: "https://www.linkedin.com/in/kunal-solanki-642220321/"
    },
    {
      name: "Nishiraj Singh Panwar",
      role: "UI/UX Developer",
      linkedin: "https://www.linkedin.com/in/nishiraj-singh-panwar/"
    },
    {
      name: "Shankar Soni",
      role: "Backend Developer",
      linkedin: "https://www.linkedin.com/in/shankar-soni-82b246337/"
    }
  ]

  return (
    <footer className="mt-16 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-12">
        <Card>
          <CardContent className="pt-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Users className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Team StackCrew</h2>
              </div>
              <p className="text-xl text-muted-foreground">
                Built with passion for innovative AI-powered design solutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-lg text-muted-foreground">{member.role}</p>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-base"
                  >
                    <Linkedin className="h-5 w-5" />
                    Connect on LinkedIn
                  </a>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12 pt-8 border-t">
              <p className="text-lg text-muted-foreground">
                © 2025 Team StackCrew. Built for Hack Node India with ❤️
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </footer>
  )
}