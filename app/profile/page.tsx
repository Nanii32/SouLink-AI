"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Heart,
  Settings,
  LogOut,
  ArrowLeft,
  User,
  Shield,
  Bell,
  Download,
  Trash2,
  Camera,
  Save,
  Mail,
  Lock,
  Smartphone,
} from "lucide-react"

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Sarah Johnson",
    email: "sarah@example.com",
    bio: "On a journey of self-discovery and emotional wellness. Finding peace through daily reflection.",
    timezone: "America/New_York",
    language: "en",
  })

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyInsights: true,
    dailyReminders: true,
    aiReflections: true,
    dataAnalytics: true,
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: "private",
    dataSharing: false,
    analyticsOptIn: true,
    marketingEmails: false,
  })

  const user = {
    name: "Sarah",
    email: "sarah@example.com",
    avatar: "/abstract-profile.png",
    streak: 7,
    joinDate: "January 2024",
    totalEntries: 23,
    totalReflections: 18,
  }

  const handleSaveProfile = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      alert("Profile updated successfully!")
    }, 1000)
  }

  const handleExportData = () => {
    // Simulate data export
    alert("Your data export has been prepared and will be sent to your email shortly.")
  }

  const handleDeleteAccount = () => {
    // This would handle account deletion
    alert("Account deletion initiated. You will receive a confirmation email.")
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
                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile & Settings</h1>
            <p className="text-muted-foreground">Manage your account, privacy settings, and personal preferences</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Profile Overview Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="relative mb-4">
                  <Avatar className="w-20 h-20 mx-auto">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback className="bg-primary/20 text-primary font-semibold text-2xl">
                      {user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0 bg-background"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{profileData.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{profileData.email}</p>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Member since</span>
                    <span className="text-foreground">{user.joinDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Journal entries</span>
                    <span className="text-foreground">{user.totalEntries}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">AI reflections</span>
                    <span className="text-foreground">{user.totalReflections}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current streak</span>
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {user.streak} days
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Settings Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-card/50">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="privacy">Privacy</TabsTrigger>
                <TabsTrigger value="data">Data & Security</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card className="border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Personal Information
                    </CardTitle>
                    <CardDescription>Update your personal details and profile information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="bg-background/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          className="bg-background/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about your wellness journey..."
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        className="bg-background/50 min-h-[100px]"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select
                          value={profileData.timezone}
                          onValueChange={(value) => setProfileData({ ...profileData, timezone: value })}
                        >
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="America/New_York">Eastern Time</SelectItem>
                            <SelectItem value="America/Chicago">Central Time</SelectItem>
                            <SelectItem value="America/Denver">Mountain Time</SelectItem>
                            <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Select
                          value={profileData.language}
                          onValueChange={(value) => setProfileData({ ...profileData, language: value })}
                        >
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Spanish</SelectItem>
                            <SelectItem value="fr">French</SelectItem>
                            <SelectItem value="de">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button onClick={handleSaveProfile} disabled={isLoading} className="flex items-center gap-2">
                        <Save className="w-4 h-4" />
                        {isLoading ? "Saving..." : "Save Changes"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card className="border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-accent" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>Choose how and when you want to receive notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Email Notifications</Label>
                          <p className="text-sm text-muted-foreground">
                            Receive important updates and insights via email
                          </p>
                        </div>
                        <Switch
                          checked={preferences.emailNotifications}
                          onCheckedChange={(checked) => setPreferences({ ...preferences, emailNotifications: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Push Notifications</Label>
                          <p className="text-sm text-muted-foreground">Get gentle reminders on your device</p>
                        </div>
                        <Switch
                          checked={preferences.pushNotifications}
                          onCheckedChange={(checked) => setPreferences({ ...preferences, pushNotifications: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Weekly Insights</Label>
                          <p className="text-sm text-muted-foreground">Receive weekly emotional wellness summaries</p>
                        </div>
                        <Switch
                          checked={preferences.weeklyInsights}
                          onCheckedChange={(checked) => setPreferences({ ...preferences, weeklyInsights: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Daily Reminders</Label>
                          <p className="text-sm text-muted-foreground">Gentle daily prompts to journal and reflect</p>
                        </div>
                        <Switch
                          checked={preferences.dailyReminders}
                          onCheckedChange={(checked) => setPreferences({ ...preferences, dailyReminders: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">AI Reflection Notifications</Label>
                          <p className="text-sm text-muted-foreground">
                            Get notified when new AI insights are available
                          </p>
                        </div>
                        <Switch
                          checked={preferences.aiReflections}
                          onCheckedChange={(checked) => setPreferences({ ...preferences, aiReflections: checked })}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="privacy" className="space-y-6">
                <Card className="border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Privacy & Data Control
                    </CardTitle>
                    <CardDescription>Control how your data is used and shared</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Profile Visibility</Label>
                          <p className="text-sm text-muted-foreground">Control who can see your profile information</p>
                        </div>
                        <Select
                          value={privacy.profileVisibility}
                          onValueChange={(value) => setPrivacy({ ...privacy, profileVisibility: value })}
                        >
                          <SelectTrigger className="w-32 bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="private">Private</SelectItem>
                            <SelectItem value="friends">Friends</SelectItem>
                            <SelectItem value="public">Public</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Data Sharing</Label>
                          <p className="text-sm text-muted-foreground">Allow anonymized data to improve AI insights</p>
                        </div>
                        <Switch
                          checked={privacy.dataSharing}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, dataSharing: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Analytics Opt-in</Label>
                          <p className="text-sm text-muted-foreground">
                            Help us improve the platform with usage analytics
                          </p>
                        </div>
                        <Switch
                          checked={privacy.analyticsOptIn}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, analyticsOptIn: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base">Marketing Emails</Label>
                          <p className="text-sm text-muted-foreground">
                            Receive updates about new features and wellness tips
                          </p>
                        </div>
                        <Switch
                          checked={privacy.marketingEmails}
                          onCheckedChange={(checked) => setPrivacy({ ...privacy, marketingEmails: checked })}
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="font-medium text-foreground mb-2">Data Rights</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        You have full control over your personal data. You can request access, corrections, or deletion
                        at any time.
                      </p>
                      <div className="flex gap-3">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Mail className="w-4 h-4 mr-2" />
                          Request Data Access
                        </Button>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Download className="w-4 h-4 mr-2" />
                          Download My Data
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="data" className="space-y-6">
                <Card className="border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-accent" />
                      Data & Security
                    </CardTitle>
                    <CardDescription>Manage your data export, backup, and account security</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-accent/10 rounded-lg">
                        <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          Export Your Data
                        </h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Download all your journal entries, AI reflections, and insights in a portable format.
                        </p>
                        <Button onClick={handleExportData} variant="outline" size="sm" className="bg-transparent">
                          Export All Data
                        </Button>
                      </div>

                      <div className="p-4 bg-primary/10 rounded-lg">
                        <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Security Settings
                        </h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Keep your account secure with two-factor authentication and regular password updates.
                        </p>
                        <div className="flex gap-3">
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Lock className="w-4 h-4 mr-2" />
                            Change Password
                          </Button>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Smartphone className="w-4 h-4 mr-2" />
                            Enable 2FA
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                        <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                          <Trash2 className="w-4 h-4" />
                          Danger Zone
                        </h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                              Delete Account
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your account and remove all
                                your journal entries, AI reflections, and personal data from our servers.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={handleDeleteAccount}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Yes, delete my account
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
