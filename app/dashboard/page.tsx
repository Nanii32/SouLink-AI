"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Heart,
  PenTool,
  Sparkles,
  Calendar,
  TrendingUp,
  Brain,
  Settings,
  LogOut,
  Lightbulb,
  Send,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [journalEntry, setJournalEntry] = useState("")
  const [isGeneratingReflection, setIsGeneratingReflection] = useState(false)
  const [aiReflection, setAiReflection] = useState("")
  const [currentPrompt, setCurrentPrompt] = useState("How are you feeling today? What thoughts are on your mind?")

  // Mock user data
  const user = {
    name: "Sarah",
    email: "sarah@example.com",
    avatar: "/abstract-profile.png",
    joinDate: "January 2024",
    streak: 7,
  }

  // Daily prompts for inspiration
  const dailyPrompts = [
    "How are you feeling today? What thoughts are on your mind?",
    "What moment today made you feel most alive?",
    "What challenge are you facing, and how might you approach it with kindness?",
    "What are you grateful for in this moment?",
    "What would you tell your younger self about today?",
    "What emotions are you carrying, and what do they need from you?",
    "How did you show yourself compassion today?",
    "What patterns do you notice in your thoughts lately?",
  ]

  const handleGenerateReflection = async () => {
    if (!journalEntry.trim()) return

    setIsGeneratingReflection(true)

    // Simulate AI reflection generation
    setTimeout(() => {
      const reflections = [
        "I can sense the depth of emotion in your words. It takes courage to express these feelings, and I want you to know that what you're experiencing is valid. Your awareness of these patterns shows incredible self-insight. Consider how you might offer yourself the same compassion you'd give a dear friend facing similar challenges.",
        "Thank you for sharing so openly. I notice themes of growth and resilience in your writing. The fact that you're taking time to reflect shows your commitment to understanding yourself better. What you're feeling is part of your human experience, and it's okay to sit with these emotions without needing to fix them immediately.",
        "Your words reveal a beautiful complexity of human emotion. I'm struck by your honesty and vulnerability. These feelings you're describing are signals from your inner wisdom - they're trying to tell you something important about what you need right now. Trust in your ability to navigate this journey.",
      ]

      setAiReflection(reflections[Math.floor(Math.random() * reflections.length)])
      setIsGeneratingReflection(false)
    }, 2000)
  }

  const handleNewPrompt = () => {
    const randomPrompt = dailyPrompts[Math.floor(Math.random() * dailyPrompts.length)]
    setCurrentPrompt(randomPrompt)
  }

  const handleSaveEntry = () => {
    // In a real app, this would save to database
    alert("Journal entry saved! 💙")
    setJournalEntry("")
    setAiReflection("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-popover">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">SoulLink AI</span>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/dashboard" className="text-foreground font-medium">
                  Dashboard
                </Link>
                <Link href="/insights" className="text-muted-foreground hover:text-foreground transition-colors">
                  Insights
                </Link>
                <Link href="/history" className="text-muted-foreground hover:text-foreground transition-colors">
                  History
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                {user.streak} day streak
              </Badge>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <LogOut className="w-4 h-4" />
              </Button>
              <Avatar>
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="bg-primary/20 text-primary font-semibold text-lg">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Welcome back, {user.name}</h1>
              <p className="text-muted-foreground">Ready to continue your soul journey?</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Journal Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Prompt */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-accent" />
                    <CardTitle className="text-lg">Today's Reflection Prompt</CardTitle>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleNewPrompt}>
                    <Sparkles className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground font-medium italic">"{currentPrompt}"</p>
              </CardContent>
            </Card>

            {/* Journal Entry */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PenTool className="w-5 h-5 text-primary" />
                  <CardTitle>Your Journal</CardTitle>
                </div>
                <CardDescription>
                  Express your thoughts freely. Your AI companion is here to listen and reflect.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Start writing your thoughts here... Remember, this is your safe space to be completely honest with yourself."
                  value={journalEntry}
                  onChange={(e) => setJournalEntry(e.target.value)}
                  className="min-h-[200px] bg-background/50 border-border focus:border-primary transition-colors resize-none"
                />
                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleGenerateReflection}
                    disabled={!journalEntry.trim() || isGeneratingReflection}
                    className="flex items-center gap-2"
                  >
                    {isGeneratingReflection ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Reflecting...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4" />
                        Get AI Reflection
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSaveEntry}
                    disabled={!journalEntry.trim()}
                    className="flex items-center gap-2 bg-transparent"
                  >
                    <Send className="w-4 h-4" />
                    Save Entry
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* AI Reflection Panel */}
            {aiReflection && (
              <Card className="border-0 bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <CardTitle className="text-primary">AI Reflection</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground leading-relaxed italic">"{aiReflection}"</p>
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground">
                      This reflection was generated with empathy and care. Take what resonates and leave what doesn't.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Your Journey</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Streak</span>
                  <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                    {user.streak} days
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Member Since</span>
                  <span className="text-foreground font-medium">{user.joinDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total Entries</span>
                  <span className="text-foreground font-medium">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">AI Reflections</span>
                  <span className="text-foreground font-medium">18</span>
                </div>
              </CardContent>
            </Card>

            {/* Emotional Insights Preview */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent" />
                    <CardTitle className="text-lg">Emotional Insights</CardTitle>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/insights">
                      <BarChart3 className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">This Week</span>
                    <Badge variant="outline" className="text-xs">
                      Trending Up
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span className="text-sm text-foreground">Gratitude</span>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full w-4/5"></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-accent rounded-full"></div>
                      <span className="text-sm text-foreground">Reflection</span>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full w-3/5"></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-secondary rounded-full"></div>
                      <span className="text-sm text-foreground">Growth</span>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div className="bg-secondary h-2 rounded-full w-2/3"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Entries */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Recent Entries</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-background/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium mb-1">Yesterday</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      "Today I felt a deep sense of gratitude for the small moments..."
                    </p>
                  </div>
                  <div className="p-3 bg-background/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium mb-1">2 days ago</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      "I've been thinking about how change feels scary but also..."
                    </p>
                  </div>
                  <div className="p-3 bg-background/50 rounded-lg">
                    <p className="text-sm text-foreground font-medium mb-1">3 days ago</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      "The conversation with my friend made me realize..."
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
