"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Heart,
  TrendingUp,
  Brain,
  Settings,
  LogOut,
  Calendar,
  PieChart,
  Activity,
  Sparkles,
  ArrowLeft,
  Download,
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts"

export default function InsightsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  // Mock user data
  const user = {
    name: "Sarah",
    email: "sarah@example.com",
    avatar: "/abstract-profile.png",
    streak: 7,
  }

  // Mock emotional data for charts
  const emotionalTrendData = [
    { date: "Jan 1", gratitude: 65, reflection: 45, growth: 55, stress: 35, joy: 70 },
    { date: "Jan 8", gratitude: 70, reflection: 55, growth: 60, stress: 30, joy: 75 },
    { date: "Jan 15", gratitude: 75, reflection: 65, growth: 70, stress: 25, joy: 80 },
    { date: "Jan 22", gratitude: 80, reflection: 70, growth: 75, stress: 20, joy: 85 },
    { date: "Jan 29", gratitude: 85, reflection: 75, growth: 80, stress: 15, joy: 90 },
    { date: "Feb 5", gratitude: 82, reflection: 78, growth: 85, stress: 18, joy: 88 },
    { date: "Feb 12", gratitude: 88, reflection: 82, growth: 88, stress: 12, joy: 92 },
  ]

  const moodDistributionData = [
    { name: "Gratitude", value: 35, color: "hsl(var(--primary))" },
    { name: "Joy", value: 28, color: "hsl(var(--accent))" },
    { name: "Reflection", value: 20, color: "hsl(var(--chart-3))" },
    { name: "Growth", value: 12, color: "hsl(var(--chart-4))" },
    { name: "Calm", value: 5, color: "hsl(var(--chart-5))" },
  ]

  const weeklyActivityData = [
    { day: "Mon", entries: 3, reflections: 2 },
    { day: "Tue", entries: 2, reflections: 1 },
    { day: "Wed", entries: 4, reflections: 3 },
    { day: "Thu", entries: 1, reflections: 1 },
    { day: "Fri", entries: 3, reflections: 2 },
    { day: "Sat", entries: 2, reflections: 2 },
    { day: "Sun", entries: 3, reflections: 3 },
  ]

  const emotionalInsights = [
    {
      title: "Growing Gratitude",
      description: "Your gratitude expressions have increased 40% this month",
      trend: "up",
      color: "text-primary",
    },
    {
      title: "Consistent Reflection",
      description: "You've maintained daily reflection for 7 consecutive days",
      trend: "stable",
      color: "text-accent",
    },
    {
      title: "Stress Reduction",
      description: "Stress-related entries have decreased by 60% since last month",
      trend: "down",
      color: "text-primary",
    },
    {
      title: "Emotional Awareness",
      description: "Your emotional vocabulary has expanded with 12 new feeling words",
      trend: "up",
      color: "text-accent",
    },
  ]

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
                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <Link href="/insights" className="text-foreground font-medium">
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
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Emotional Insights</h1>
            <p className="text-muted-foreground">
              Discover patterns in your emotional journey and track your growth over time
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Key Insights Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {emotionalInsights.map((insight, index) => (
            <Card key={index} className="border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground text-sm">{insight.title}</h3>
                  <div className={`w-2 h-2 rounded-full ${insight.color.replace("text-", "bg-")}`}></div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics */}
        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-card/50">
            <TabsTrigger value="trends">Emotional Trends</TabsTrigger>
            <TabsTrigger value="distribution">Mood Distribution</TabsTrigger>
            <TabsTrigger value="activity">Activity Patterns</TabsTrigger>
            <TabsTrigger value="progress">Progress Tracking</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-6">
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Emotional Trends Over Time
                    </CardTitle>
                    <CardDescription>Track how your emotions have evolved over the past month</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    gratitude: {
                      label: "Gratitude",
                      color: "hsl(var(--primary))",
                    },
                    joy: {
                      label: "Joy",
                      color: "hsl(var(--accent))",
                    },
                    reflection: {
                      label: "Reflection",
                      color: "hsl(var(--chart-3))",
                    },
                    growth: {
                      label: "Growth",
                      color: "hsl(var(--chart-4))",
                    },
                  }}
                  className="h-[400px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={emotionalTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="gratitude"
                        stackId="1"
                        stroke="var(--color-gratitude)"
                        fill="var(--color-gratitude)"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="joy"
                        stackId="1"
                        stroke="var(--color-joy)"
                        fill="var(--color-joy)"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="reflection"
                        stackId="1"
                        stroke="var(--color-reflection)"
                        fill="var(--color-reflection)"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="growth"
                        stackId="1"
                        stroke="var(--color-growth)"
                        fill="var(--color-growth)"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-accent" />
                    Mood Distribution
                  </CardTitle>
                  <CardDescription>Breakdown of your emotional expressions this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      gratitude: { label: "Gratitude", color: "hsl(var(--primary))" },
                      joy: { label: "Joy", color: "hsl(var(--accent))" },
                      reflection: { label: "Reflection", color: "hsl(var(--chart-3))" },
                      growth: { label: "Growth", color: "hsl(var(--chart-4))" },
                      calm: { label: "Calm", color: "hsl(var(--chart-5))" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <RechartsPieChart
                          dataKey="value"
                          data={moodDistributionData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                        >
                          {moodDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </RechartsPieChart>
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="border-0 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Emotional Vocabulary
                  </CardTitle>
                  <CardDescription>Most frequently used emotional expressions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Grateful</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full w-5/6"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">42</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Peaceful</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full w-4/6"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">28</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Hopeful</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-chart-3 h-2 rounded-full w-3/6"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">22</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Reflective</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-chart-4 h-2 rounded-full w-2/6"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">18</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">Curious</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div className="bg-chart-5 h-2 rounded-full w-1/6"></div>
                        </div>
                        <span className="text-xs text-muted-foreground">12</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-accent" />
                  Weekly Activity Patterns
                </CardTitle>
                <CardDescription>Your journaling and reflection activity throughout the week</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    entries: {
                      label: "Journal Entries",
                      color: "hsl(var(--primary))",
                    },
                    reflections: {
                      label: "AI Reflections",
                      color: "hsl(var(--accent))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyActivityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="entries" fill="var(--color-entries)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="reflections" fill="var(--color-reflections)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    Emotional Growth Score
                  </CardTitle>
                  <CardDescription>Your overall emotional wellness progression</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">8.4</div>
                      <p className="text-sm text-muted-foreground">out of 10</p>
                      <Badge variant="secondary" className="bg-accent/20 text-accent-foreground mt-2">
                        +1.2 this month
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">Self-Awareness</span>
                          <span className="text-muted-foreground">9.2</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full w-[92%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">Emotional Regulation</span>
                          <span className="text-muted-foreground">7.8</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full w-[78%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">Resilience</span>
                          <span className="text-muted-foreground">8.1</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-chart-3 h-2 rounded-full w-[81%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">Mindfulness</span>
                          <span className="text-muted-foreground">8.9</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-chart-4 h-2 rounded-full w-[89%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-accent" />
                    Milestones & Achievements
                  </CardTitle>
                  <CardDescription>Your emotional wellness journey highlights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-foreground">7-Day Streak</p>
                        <p className="text-xs text-muted-foreground">Consistent daily journaling</p>
                        <p className="text-xs text-muted-foreground">Today</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Emotional Vocabulary Expansion</p>
                        <p className="text-xs text-muted-foreground">Used 12 new feeling words</p>
                        <p className="text-xs text-muted-foreground">3 days ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-chart-3 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Stress Reduction</p>
                        <p className="text-xs text-muted-foreground">60% decrease in stress mentions</p>
                        <p className="text-xs text-muted-foreground">1 week ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-chart-4 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-foreground">First AI Reflection</p>
                        <p className="text-xs text-muted-foreground">Started your journey with SoulLink AI</p>
                        <p className="text-xs text-muted-foreground">2 weeks ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
