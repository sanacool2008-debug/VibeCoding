"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Flame, BookOpen, TrendingUp, Calendar, Target, Trophy, Star, CheckCircle2 } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

// Mock progress data - in a real app this would come from an API
const progressData = [
  { day: "Mon", completion: 85 },
  { day: "Tue", completion: 92 },
  { day: "Wed", completion: 78 },
  { day: "Thu", completion: 95 },
  { day: "Fri", completion: 88 },
  { day: "Sat", completion: 100 },
  { day: "Sun", completion: 90 },
]

const milestones = [
  { id: 1, title: "First Week Complete", achieved: true, icon: CheckCircle2 },
  { id: 2, title: "7-Day Streak", achieved: true, icon: Flame },
  { id: 3, title: "50 Lessons Completed", achieved: false, icon: BookOpen },
  { id: 4, title: "Perfect Week", achieved: false, icon: Trophy },
]

export default function DashboardPage() {
  const router = useRouter()
  const [dailyStreak, setDailyStreak] = useState(7)
  const [weeklyCompletion, setWeeklyCompletion] = useState(89)
  const [totalLessons, setTotalLessons] = useState(42)
  const [currentGoal, setCurrentGoal] = useState("English Improvement")

  // Calculate motivational message based on progress
  const getMotivationalMessage = () => {
    if (weeklyCompletion >= 95) {
      return "Outstanding! You're crushing your learning goals! 🚀"
    } else if (weeklyCompletion >= 80) {
      return "Great progress! Keep up the momentum! 💪"
    } else if (weeklyCompletion >= 60) {
      return "You're doing well! A little more effort will make a big difference! 📈"
    } else {
      return "Every expert was once a beginner. Let's get back on track! 🌟"
    }
  }

  const getStreakMessage = () => {
    if (dailyStreak >= 30) {
      return "Incredible dedication!"
    } else if (dailyStreak >= 14) {
      return "Building strong habits!"
    } else if (dailyStreak >= 7) {
      return "One week strong!"
    } else {
      return "Keep building your streak!"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={() => router.push("/")} className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold text-foreground">SkillBoost</h1>
              </div>
            </div>
            <Badge variant="secondary" className="flex items-center gap-2">
              <Target className="w-3 h-3" />
              {currentGoal}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Your Progress Dashboard</h2>
            <p className="text-lg text-muted-foreground">{getMotivationalMessage()}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Daily Streak */}
            <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Flame className="w-6 h-6 text-orange-600" />
                  </div>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    {getStreakMessage()}
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-orange-800 mb-1">{dailyStreak}</div>
                <div className="text-sm text-orange-600">Day Streak</div>
              </CardContent>
            </Card>

            {/* Weekly Completion */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-800 mb-1">{weeklyCompletion}%</div>
                <div className="text-sm text-green-600">This Week</div>
                <Progress value={weeklyCompletion} className="mt-2 h-2" />
              </CardContent>
            </Card>

            {/* Total Lessons */}
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <Star className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-800 mb-1">{totalLessons}</div>
                <div className="text-sm text-blue-600">Lessons Completed</div>
              </CardContent>
            </Card>

            {/* Achievement Score */}
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-purple-600" />
                  </div>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    Rising
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-purple-800 mb-1">1,247</div>
                <div className="text-sm text-purple-600">XP Points</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Weekly Progress
                </CardTitle>
                <CardDescription>Your daily completion rates over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={progressData}>
                      <XAxis dataKey="day" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Completion"]}
                        labelStyle={{ color: "hsl(var(--foreground))" }}
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="completion"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Milestones
                </CardTitle>
                <CardDescription>Track your learning achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone) => {
                    const IconComponent = milestone.icon
                    return (
                      <div
                        key={milestone.id}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                          milestone.achieved
                            ? "bg-green-50 border border-green-200"
                            : "bg-muted/50 border border-border"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            milestone.achieved ? "bg-green-100" : "bg-muted"
                          }`}
                        >
                          <IconComponent
                            className={`w-5 h-5 ${milestone.achieved ? "text-green-600" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div className="flex-1">
                          <div className={`font-medium ${milestone.achieved ? "text-green-800" : "text-foreground"}`}>
                            {milestone.title}
                          </div>
                          {milestone.achieved && <div className="text-sm text-green-600">Completed!</div>}
                        </div>
                        {milestone.achieved && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => router.push("/playlist/english-improvement")}
              className="flex items-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              Continue Learning
            </Button>
            <Button variant="outline" size="lg" onClick={() => router.push("/")} className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Change Goals
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
