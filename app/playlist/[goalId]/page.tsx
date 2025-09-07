"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, Check, ArrowLeft, Clock, Headphones, Video, Flame, BookOpen, TrendingUp } from "lucide-react"

// Sample playlist data - in a real app this would come from an API
const playlistData = {
  "english-improvement": {
    title: "English Improvement",
    videos: [
      {
        id: "v1",
        title: "Advanced Vocabulary Building Techniques",
        duration: "8:45",
        type: "video",
        completed: false,
        thumbnail: "/english-vocabulary-lesson.jpg",
      },
      {
        id: "v2",
        title: "Pronunciation Mastery: Common Mistakes",
        duration: "12:30",
        type: "video",
        completed: false,
        thumbnail: "/pronunciation-training.jpg",
      },
      {
        id: "v3",
        title: "Business English Conversations",
        duration: "15:20",
        type: "video",
        completed: false,
        thumbnail: "/business-english-meeting.png",
      },
      {
        id: "v4",
        title: "Grammar Shortcuts for Professionals",
        duration: "10:15",
        type: "video",
        completed: false,
        thumbnail: "/english-grammar-lesson.jpg",
      },
      {
        id: "v5",
        title: "Confident Email Writing",
        duration: "7:30",
        type: "video",
        completed: false,
        thumbnail: "/professional-email-writing.jpg",
      },
    ],
    podcast: {
      id: "p1",
      title: "The English Learning Journey: Expert Interview",
      duration: "25:45",
      type: "podcast",
      completed: false,
      description:
        "Join language expert Dr. Sarah Chen as she shares proven strategies for accelerating English fluency in professional settings.",
    },
  },
  "public-speaking": {
    title: "Public Speaking",
    videos: [
      {
        id: "v1",
        title: "Overcoming Stage Fright",
        duration: "9:15",
        type: "video",
        completed: false,
        thumbnail: "/public-speaking-confidence.jpg",
      },
      {
        id: "v2",
        title: "Structuring Your Presentation",
        duration: "11:20",
        type: "video",
        completed: false,
        thumbnail: "/presentation-structure.jpg",
      },
      {
        id: "v3",
        title: "Voice Projection and Clarity",
        duration: "8:45",
        type: "video",
        completed: false,
        thumbnail: "/voice-training-speaker.jpg",
      },
      {
        id: "v4",
        title: "Engaging Your Audience",
        duration: "13:30",
        type: "video",
        completed: false,
        thumbnail: "/audience-engagement-presentation.jpg",
      },
      {
        id: "v5",
        title: "Handling Q&A Sessions",
        duration: "10:00",
        type: "video",
        completed: false,
        thumbnail: "/question-answer-session.jpg",
      },
    ],
    podcast: {
      id: "p1",
      title: "TED Speakers Share Their Secrets",
      duration: "32:15",
      type: "podcast",
      completed: false,
      description:
        "Behind-the-scenes insights from renowned TED speakers on crafting memorable presentations that inspire action.",
    },
  },
}

export default function PlaylistPage() {
  const params = useParams()
  const router = useRouter()
  const goalId = params.goalId as string

  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null)
  const [completedItems, setCompletedItems] = useState<string[]>([])
  const [dailyStreak, setDailyStreak] = useState(7) // Mock streak data

  const playlist = playlistData[goalId as keyof typeof playlistData]

  useEffect(() => {
    // Load completed items from localStorage in a real app
    const saved = localStorage.getItem(`completed-${goalId}`)
    if (saved) {
      setCompletedItems(JSON.parse(saved))
    }
  }, [goalId])

  if (!playlist) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Goal not found</h2>
          <Button onClick={() => router.push("/")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Goals
          </Button>
        </div>
      </div>
    )
  }

  const togglePlay = (itemId: string) => {
    setCurrentlyPlaying(currentlyPlaying === itemId ? null : itemId)
  }

  const markAsComplete = (itemId: string) => {
    const newCompleted = [...completedItems, itemId]
    setCompletedItems(newCompleted)
    localStorage.setItem(`completed-${goalId}`, JSON.stringify(newCompleted))

    // Stop playing if this item was playing
    if (currentlyPlaying === itemId) {
      setCurrentlyPlaying(null)
    }
  }

  const totalItems = playlist.videos.length + 1 // +1 for podcast
  const completedCount = completedItems.length
  const progressPercentage = (completedCount / totalItems) * 100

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
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/dashboard")}
                className="flex items-center gap-2"
              >
                <TrendingUp className="w-4 h-4" />
                Dashboard
              </Button>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium">{dailyStreak} day streak</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">Today's {playlist.title} Playlist</h2>
                <p className="text-muted-foreground">Complete your daily learning goals</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">
                  {completedCount}/{totalItems}
                </div>
                <div className="text-sm text-muted-foreground">completed</div>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>

          {/* Videos Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Video Lessons</h3>
              <Badge variant="secondary">{playlist.videos.length} videos</Badge>
            </div>

            <div className="grid gap-4">
              {playlist.videos.map((video, index) => {
                const isCompleted = completedItems.includes(video.id)
                const isPlaying = currentlyPlaying === video.id

                return (
                  <Card key={video.id} className={`transition-all ${isCompleted ? "opacity-60" : ""}`}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="relative flex-shrink-0">
                          <img
                            src={video.thumbnail || "/placeholder.svg"}
                            alt={video.title}
                            className="w-32 h-20 object-cover rounded-lg"
                          />
                          <Button
                            size="sm"
                            variant={isPlaying ? "secondary" : "default"}
                            className="absolute inset-0 m-auto w-10 h-10 rounded-full"
                            onClick={() => togglePlay(video.id)}
                            disabled={isCompleted}
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </Button>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-foreground text-balance">{video.title}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{video.duration}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              Video {index + 1}
                            </Badge>

                            {isCompleted ? (
                              <div className="flex items-center gap-2 text-green-600">
                                <Check className="w-4 h-4" />
                                <span className="text-sm">Completed</span>
                              </div>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => markAsComplete(video.id)}
                                className="text-xs"
                              >
                                Mark Complete
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Podcast Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Headphones className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Featured Podcast</h3>
              <Badge variant="secondary">1 episode</Badge>
            </div>

            <Card className={`transition-all ${completedItems.includes(playlist.podcast.id) ? "opacity-60" : ""}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-balance">{playlist.podcast.title}</CardTitle>
                    <CardDescription className="text-pretty mt-2">{playlist.podcast.description}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground ml-4">
                    <Clock className="w-3 h-3" />
                    <span>{playlist.podcast.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Button
                    variant={currentlyPlaying === playlist.podcast.id ? "secondary" : "default"}
                    onClick={() => togglePlay(playlist.podcast.id)}
                    disabled={completedItems.includes(playlist.podcast.id)}
                    className="flex items-center gap-2"
                  >
                    {currentlyPlaying === playlist.podcast.id ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    {currentlyPlaying === playlist.podcast.id ? "Pause" : "Play"}
                  </Button>

                  {completedItems.includes(playlist.podcast.id) ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <Check className="w-4 h-4" />
                      <span className="text-sm">Completed</span>
                    </div>
                  ) : (
                    <Button variant="outline" onClick={() => markAsComplete(playlist.podcast.id)}>
                      Mark Complete
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Daily Summary */}
          {completedCount === totalItems && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Daily Goal Complete!</h3>
                <p className="text-green-700 mb-4">
                  Congratulations! You've completed today's {playlist.title.toLowerCase()} playlist.
                </p>
                <Button onClick={() => router.push("/")} className="bg-green-600 hover:bg-green-700">
                  Back to Goals
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
