"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, Brain, Users, BookOpen, Target, Zap, Globe, TrendingUp, Clock, Star, BarChart3 } from "lucide-react"

const learningGoals = [
  {
    id: "english-improvement",
    title: "English Improvement",
    description: "Enhance your vocabulary, pronunciation, and fluency with structured audio lessons",
    icon: Globe,
    color: "bg-blue-50 text-blue-600 border-blue-200",
    duration: "15-30 min/day",
    level: "All Levels",
    popularity: 4.8,
  },
  {
    id: "public-speaking",
    title: "Public Speaking",
    description: "Build confidence and master the art of presenting with expert guidance",
    icon: Mic,
    color: "bg-purple-50 text-purple-600 border-purple-200",
    duration: "20-40 min/day",
    level: "Beginner to Advanced",
    popularity: 4.9,
  },
  {
    id: "focus-enhancement",
    title: "Focus Enhancement",
    description: "Improve concentration and productivity through mindfulness and cognitive training",
    icon: Target,
    color: "bg-green-50 text-green-600 border-green-200",
    duration: "10-25 min/day",
    level: "All Levels",
    popularity: 4.7,
  },
  {
    id: "leadership-skills",
    title: "Leadership Skills",
    description: "Develop essential leadership qualities and team management abilities",
    icon: Users,
    color: "bg-orange-50 text-orange-600 border-orange-200",
    duration: "25-45 min/day",
    level: "Intermediate to Advanced",
    popularity: 4.6,
  },
  {
    id: "critical-thinking",
    title: "Critical Thinking",
    description: "Sharpen analytical skills and decision-making through structured exercises",
    icon: Brain,
    color: "bg-indigo-50 text-indigo-600 border-indigo-200",
    duration: "20-35 min/day",
    level: "All Levels",
    popularity: 4.5,
  },
  {
    id: "business-communication",
    title: "Business Communication",
    description: "Master professional communication for meetings, emails, and presentations",
    icon: BookOpen,
    color: "bg-teal-50 text-teal-600 border-teal-200",
    duration: "15-30 min/day",
    level: "Beginner to Advanced",
    popularity: 4.8,
  },
  {
    id: "productivity-hacks",
    title: "Productivity Hacks",
    description: "Learn time management techniques and efficiency strategies for busy professionals",
    icon: Zap,
    color: "bg-yellow-50 text-yellow-600 border-yellow-200",
    duration: "10-20 min/day",
    level: "All Levels",
    popularity: 4.4,
  },
  {
    id: "career-growth",
    title: "Career Growth",
    description: "Navigate career advancement with strategic insights and networking skills",
    icon: TrendingUp,
    color: "bg-pink-50 text-pink-600 border-pink-200",
    duration: "20-40 min/day",
    level: "All Levels",
    popularity: 4.7,
  },
]

export default function GoalSelectionPage() {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const router = useRouter()

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) => (prev.includes(goalId) ? prev.filter((id) => id !== goalId) : [...prev, goalId]))
  }

  const handleContinue = () => {
    if (selectedGoals.length > 0) {
      // Navigate to the first selected goal's playlist
      router.push(`/playlist/${selectedGoals[0]}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">SkillBoost</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/dashboard")}
                className="flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </Button>
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Beta
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Choose Your Learning Goals
            </h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty max-w-2xl mx-auto">
              Select the skills you want to develop. We'll create personalized daily audio playlists to help you achieve
              your professional growth objectives.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Just 10-45 minutes per day</span>
            </div>
          </div>

          {/* Goals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {learningGoals.map((goal) => {
              const Icon = goal.icon
              const isSelected = selectedGoals.includes(goal.id)

              return (
                <Card
                  key={goal.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    isSelected ? "ring-2 ring-primary border-primary bg-primary/5" : "hover:border-accent/50"
                  }`}
                  onClick={() => toggleGoal(goal.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className={`p-2 rounded-lg ${goal.color} mb-3`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{goal.popularity}</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg text-balance">{goal.title}</CardTitle>
                    <CardDescription className="text-pretty">{goal.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <span>{goal.duration}</span>
                      <span>{goal.level}</span>
                    </div>
                    <Button variant={isSelected ? "default" : "outline"} className="w-full" size="sm">
                      {isSelected ? "Selected" : "Select Goal"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Selection Summary & Continue */}
          {selectedGoals.length > 0 && (
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {selectedGoals.length} Goal{selectedGoals.length > 1 ? "s" : ""} Selected
              </h3>
              <p className="text-muted-foreground mb-4">Ready to start your personalized learning journey?</p>
              <Button
                onClick={handleContinue}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                Start Learning
              </Button>
            </div>
          )}

          {/* Empty State */}
          {selectedGoals.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                Select at least one goal to get started with your personalized learning experience.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation Placeholder */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 md:hidden">
        <div className="flex justify-center">
          <Badge variant="outline" className="text-xs">
            Mobile navigation coming soon
          </Badge>
        </div>
      </div>
    </div>
  )
}
