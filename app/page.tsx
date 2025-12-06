'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, Copy, RotateCcw, Share2, Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface Post {
  x_post: {
    content: string
    character_count: number
    hashtags: string[]
    within_limit: boolean
  }
  linkedin_post: {
    content: string
    character_count: number
    hashtags: string[]
    hook: string
  }
  discord_post: {
    content: string
    emojis_used: string[]
    discussion_prompt: string
  }
}

interface ApiResponse {
  success: boolean
  response?: Post
  raw_response?: string
  agent_id?: string
  user_id?: string
  session_id?: string
  timestamp?: string
}

export default function HomePage() {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('professional')
  const [loading, setLoading] = useState(false)
  const [posts, setPosts] = useState<Post | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  async function handleGeneratePosts(e: React.FormEvent) {
    e.preventDefault()
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')
    setPosts(null)

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Generate social media posts for the topic: "${topic}" with tone: ${tone}. Topic: ${topic}. Tone: ${tone}`,
          agent_id: '693414e58691a38cc48c29d9'
        })
      })

      const data: ApiResponse = await response.json()

      if (data.success && data.response) {
        const postData = data.response as Post
        setPosts(postData)
      } else {
        setError('Failed to generate posts. Please try again.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function copyToClipboard(text: string, platform: string) {
    navigator.clipboard.writeText(text)
    setCopied(platform)
    setTimeout(() => setCopied(null), 2000)
  }

  function regeneratePost(platform: string) {
    // In a real app, this would call the API again with a flag to regenerate only that platform
    alert(`Regenerating ${platform} post...`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Social Content Generator</h1>
                <p className="text-sm text-slate-400">Create posts for X, LinkedIn & Discord</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Input Section */}
        <Card className="bg-slate-900/50 border-slate-800 mb-12">
          <CardHeader className="border-b border-slate-800">
            <CardTitle className="text-white">Create Content</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleGeneratePosts} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Topic or Idea
                </label>
                <Textarea
                  placeholder="Enter your topic or idea... (e.g., 'AI productivity tools for remote teams')"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 min-h-24 resize-none"
                  maxLength={500}
                />
                <p className="text-xs text-slate-400 mt-2">{topic.length}/500 characters</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Tone
                  </label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="professional" className="text-white">Professional</SelectItem>
                      <SelectItem value="casual" className="text-white">Casual</SelectItem>
                      <SelectItem value="witty" className="text-white">Witty</SelectItem>
                      <SelectItem value="inspiring" className="text-white">Inspiring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button
                    type="submit"
                    disabled={loading || !topic.trim()}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold h-10"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      'Generate Posts'
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {error && (
              <Alert className="mt-6 bg-red-950/20 border-red-900/50 text-red-200">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Posts Grid */}
        {posts && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* X/Twitter Post */}
            <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-950 to-blue-900 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-blue-400 flex items-center justify-center text-xs font-bold text-blue-950">
                      X
                    </div>
                    X (Twitter)
                  </CardTitle>
                  <span className="text-xs font-mono text-slate-300">
                    {posts.x_post.character_count}/280
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                  <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                    {posts.x_post.content}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-semibold mb-2">Hashtags</p>
                  <div className="flex flex-wrap gap-2">
                    {posts.x_post.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-blue-950/50 text-blue-300 px-2 py-1 rounded border border-blue-900/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-slate-700" />

                <div className="flex gap-2">
                  <Button
                    onClick={() => copyToClipboard(posts.x_post.content, 'x')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied === 'x' ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button
                    onClick={() => regeneratePost('X')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* LinkedIn Post */}
            <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-950 to-slate-900 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-sky-400 flex items-center justify-center text-xs font-bold text-sky-950">
                      in
                    </div>
                    LinkedIn
                  </CardTitle>
                  <span className="text-xs font-mono text-slate-300">
                    {posts.linkedin_post.character_count} chars
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                  <p className="text-sky-300 text-sm font-semibold mb-3">
                    {posts.linkedin_post.hook}
                  </p>
                  <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                    {posts.linkedin_post.content}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-semibold mb-2">Hashtags</p>
                  <div className="flex flex-wrap gap-2">
                    {posts.linkedin_post.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-sky-950/50 text-sky-300 px-2 py-1 rounded border border-sky-900/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-slate-700" />

                <div className="flex gap-2">
                  <Button
                    onClick={() => copyToClipboard(posts.linkedin_post.content, 'linkedin')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied === 'linkedin' ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button
                    onClick={() => regeneratePost('LinkedIn')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Discord Post */}
            <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-indigo-950 to-purple-950 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-indigo-400 flex items-center justify-center text-xs font-bold text-indigo-950">
                      ✧
                    </div>
                    Discord
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                  <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                    {posts.discord_post.content}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-semibold mb-2">Emojis Used</p>
                  <div className="flex flex-wrap gap-2">
                    {posts.discord_post.emojis_used.map((emoji, idx) => (
                      <span key={idx} className="text-lg bg-indigo-950/50 px-2 py-1 rounded border border-indigo-900/50">
                        {emoji}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-indigo-950/30 rounded p-3 border border-indigo-900/50">
                  <p className="text-xs text-indigo-300 font-semibold mb-1">Discussion Prompt</p>
                  <p className="text-sm text-slate-300 italic">
                    "{posts.discord_post.discussion_prompt}"
                  </p>
                </div>

                <div className="h-px bg-slate-700" />

                <div className="flex gap-2">
                  <Button
                    onClick={() => copyToClipboard(posts.discord_post.content, 'discord')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied === 'discord' ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button
                    onClick={() => regeneratePost('Discord')}
                    variant="outline"
                    size="sm"
                    className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Empty State */}
        {!posts && !loading && (
          <div className="text-center py-16">
            <div className="bg-slate-800/30 rounded-lg p-12 border border-slate-800">
              <p className="text-slate-400 text-lg">
                Enter a topic above to generate platform-specific content
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
