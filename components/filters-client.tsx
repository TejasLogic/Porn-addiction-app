"use client"

import type { BlockedWebsite, BlockedKeyword } from "@/lib/types"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, X, Shield, Globe, AlertTriangle, Lightbulb } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface FiltersClientProps {
  blockedWebsites: BlockedWebsite[]
  blockedKeywords: BlockedKeyword[]
}

export function FiltersClient({ blockedWebsites, blockedKeywords }: FiltersClientProps) {
  const router = useRouter()
  const [isAdultContentEnabled, setIsAdultContentEnabled] = useState(true)
  const [isAddingWebsite, setIsAddingWebsite] = useState(false)
  const [isAddingKeyword, setIsAddingKeyword] = useState(false)
  const [newWebsite, setNewWebsite] = useState("")
  const [newKeyword, setNewKeyword] = useState("")
  const [replaceTriggerWords, setReplaceTriggerWords] = useState(true)

  const handleAddWebsite = async () => {
    if (!newWebsite.trim()) return

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    await supabase.from("blocked_websites").insert({
      user_id: user.id,
      url: newWebsite.trim(),
    })

    setNewWebsite("")
    setIsAddingWebsite(false)
    router.refresh()
  }

  const handleRemoveWebsite = async (id: string) => {
    const supabase = createClient()
    await supabase.from("blocked_websites").delete().eq("id", id)
    router.refresh()
  }

  const handleAddKeyword = async () => {
    if (!newKeyword.trim()) return

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    await supabase.from("blocked_keywords").insert({
      user_id: user.id,
      keyword: newKeyword.trim(),
    })

    setNewKeyword("")
    setIsAddingKeyword(false)
    router.refresh()
  }

  const handleRemoveKeyword = async (id: string) => {
    const supabase = createClient()
    await supabase.from("blocked_keywords").delete().eq("id", id)
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 to-cyan-700">
      <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4 text-white">
            <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Link href="/dashboard">
                <ArrowLeft className="h-6 w-6" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Content Filter</h1>
              <p className="text-teal-100 mt-1">The best blocker for recovery</p>
            </div>
          </div>

          {/* Internet Filter Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                  <CardTitle>Internet Filter</CardTitle>
                </div>
                <Badge className={`${isAdultContentEnabled ? "bg-red-500" : "bg-gray-400"}`}>
                  {isAdultContentEnabled ? "Active" : "Inactive"}
                </Badge>
              </div>
              <CardDescription>Block adult websites automatically</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-purple-600" />
                  <div>
                    <div className="font-semibold">Block adult websites</div>
                    <div className="text-sm text-muted-foreground">Automatically filter harmful content</div>
                  </div>
                </div>
                <Switch checked={isAdultContentEnabled} onCheckedChange={setIsAdultContentEnabled} />
              </div>
            </CardContent>
          </Card>

          {/* Set PIN or Timer */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-cyan-50 to-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-cyan-700">
                <Shield className="h-5 w-5" />
                <div>
                  <div className="font-semibold">Set PIN or timer</div>
                  <div className="text-sm text-muted-foreground">Prevent disabling filters impulsively</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Block Websites */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-teal-600" />
                Block websites
              </CardTitle>
              <CardDescription>Add specific sites to block</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {!isAddingWebsite ? (
                <Button
                  onClick={() => setIsAddingWebsite(true)}
                  variant="outline"
                  className="w-full border-dashed border-2 border-teal-300 text-teal-700 hover:bg-teal-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add websites
                </Button>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="website">Website URL</Label>
                  <div className="flex gap-2">
                    <Input
                      id="website"
                      placeholder="example.com"
                      value={newWebsite}
                      onChange={(e) => setNewWebsite(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddWebsite()
                      }}
                    />
                    <Button onClick={handleAddWebsite} className="bg-teal-600 hover:bg-teal-700">
                      Add
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddingWebsite(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {blockedWebsites.length > 0 && (
                <div className="space-y-2 pt-2">
                  {blockedWebsites.map((website) => (
                    <div key={website.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{website.url}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveWebsite(website.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {blockedWebsites.length === 0 && !isAddingWebsite && (
                <div className="text-center py-4 text-muted-foreground text-sm">No websites blocked yet</div>
              )}
            </CardContent>
          </Card>

          {/* Block Keywords */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Add URL keywords
              </CardTitle>
              <CardDescription>Block sites containing specific words</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {!isAddingKeyword ? (
                <Button
                  onClick={() => setIsAddingKeyword(true)}
                  variant="outline"
                  className="w-full border-dashed border-2 border-orange-300 text-orange-700 hover:bg-orange-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add URL keywords
                </Button>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="keyword">Keyword</Label>
                  <div className="flex gap-2">
                    <Input
                      id="keyword"
                      placeholder="Enter keyword"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddKeyword()
                      }}
                    />
                    <Button onClick={handleAddKeyword} className="bg-orange-600 hover:bg-orange-700">
                      Add
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddingKeyword(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {blockedKeywords.length > 0 && (
                <div className="space-y-2 pt-2">
                  {blockedKeywords.map((keyword) => (
                    <div key={keyword.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-orange-500 text-white">not allowed</Badge>
                        <span className="font-medium">{keyword.keyword}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveKeyword(keyword.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {blockedKeywords.length === 0 && !isAddingKeyword && (
                <div className="text-center py-4 text-muted-foreground text-sm">No keywords blocked yet</div>
              )}
            </CardContent>
          </Card>

          {/* Reduce Temptation */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Reduce temptation</CardTitle>
              <CardDescription>Make triggers less noticeable</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-5 w-5 text-purple-600" />
                  <div>
                    <div className="font-semibold">Replace tempting words</div>
                    <div className="text-sm text-muted-foreground">Hide trigger words with alternatives</div>
                  </div>
                </div>
                <Switch checked={replaceTriggerWords} onCheckedChange={setReplaceTriggerWords} />
              </div>
            </CardContent>
          </Card>

          {/* Info Banner */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <Badge className="bg-emerald-500 text-white h-6 px-2">NEW</Badge>
                <div>
                  <div className="font-semibold text-emerald-900 mb-1">Replace trigger words</div>
                  <div className="text-sm text-emerald-700">
                    When enabled, trigger words on web pages will be automatically replaced with neutral alternatives to
                    reduce temptation
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
