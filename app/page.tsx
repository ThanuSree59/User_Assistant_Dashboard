"use client"

import { useState, useEffect } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Search, Filter, TrendingUp, MessageSquare, Users, AlertCircle } from "lucide-react"

export default function Dashboard() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [sentimentFilter, setSentimentFilter] = useState("All")

  // Simulated sentiment analysis function
  const analyzeSentiment = (text: string) => {
    const positiveWords = ["great", "awesome", "excellent", "love", "amazing", "good", "best", "wonderful", "fantastic"]
    const negativeWords = ["bad", "terrible", "worst", "hate", "poor", "awful", "disappointing", "useless"]

    const lowerText = text.toLowerCase()
    const positiveCount = positiveWords.filter((word) => lowerText.includes(word)).length
    const negativeCount = negativeWords.filter((word) => lowerText.includes(word)).length

    if (positiveCount > negativeCount) return "Positive"
    if (negativeCount > positiveCount) return "Negative"
    return "Neutral"
  }

  // Load data from Google Sheets
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        // IMPORTANT: Replace these with your actual values
        const SHEET_ID = "Your Google sheet id" // Your Sheet ID
        const API_KEY = "Your Key Here" // Replace with your API key
        const SHEET_NAME = "Sheet1" // Your sheet name

        // Fetch data from Google Sheets
        const response = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}?key=${API_KEY}`,
        )

        if (!response.ok) {
          throw new Error("Failed to fetch data from Google Sheets")
        }

        const data = await response.json()
        const rows = data.values.slice(1) // Skip header row

        // Debug: Log the first few rows to see the data structure
        console.log("First row from Google Sheets:", rows[0])
        console.log("Total rows loaded:", rows.length)

        // Fetch video titles from YouTube API (optional)
        const videoTitles = await fetchVideoTitles(rows)

        // Map rows to comment objects with sentiment analysis
        const dataWithSentiment = rows.map((row: any[], index: number) => {
          const commentText = row[3] || row[2] || row[1] || ""
          return {
            id: row[0] || `comment_${index}`,
            videoId: row[1] || "",
            author: row[2] || "Unknown",
            text: commentText,
            category: row[4] || "General Feedback",
            confidence: Number.parseFloat(row[5]) || 0,
            videoTitle: videoTitles[row[1]] || `Video ${row[1]}`,
            sentiment: analyzeSentiment(commentText),
          }
        })

        setComments(dataWithSentiment)
        setLoading(false)
      } catch (error) {
        console.error("Error loading data:", error)

        // Fallback to sample data if API fails
        const sampleData = [
          {
            id: "1",
            videoId: "video1",
            videoTitle: "Product Demo 2024",
            author: "John Doe",
            text: "This is an amazing product! Love the features.",
            category: "Sales",
            confidence: 0.95,
          },
          {
            id: "2",
            videoId: "video2",
            videoTitle: "Company Culture Video",
            author: "Jane Smith",
            text: "Great work environment! Would love to apply.",
            category: "HR",
            confidence: 0.88,
          },
          {
            id: "3",
            videoId: "video1",
            videoTitle: "Product Demo 2024",
            author: "Bob Wilson",
            text: "The marketing campaign was brilliant!",
            category: "Marketing",
            confidence: 0.92,
          },
          {
            id: "4",
            videoId: "video3",
            videoTitle: "Technical Tutorial",
            author: "Alice Brown",
            text: "Very helpful tutorial. Clear explanations.",
            category: "Technical",
            confidence: 0.9,
          },
          {
            id: "5",
            videoId: "video2",
            videoTitle: "Company Culture Video",
            author: "Mike Johnson",
            text: "Thanks for the update!",
            category: "General Feedback",
            confidence: 0.75,
          },
          {
            id: "6",
            videoId: "video4",
            videoTitle: "New Product Launch",
            author: "Sarah Lee",
            text: "Excited to see what you build next!",
            category: "Sales",
            confidence: 0.87,
          },
          {
            id: "7",
            videoId: "video5",
            videoTitle: "Behind the Scenes",
            author: "Tom Harris",
            text: "Love the transparency. Keep it up!",
            category: "General Feedback",
            confidence: 0.92,
          },
        ]

        const dataWithSentiment = sampleData.map((comment) => ({
          ...comment,
          sentiment: analyzeSentiment(comment.text),
        }))

        setComments(dataWithSentiment as any)
        setLoading(false)
      }
    }

    // Helper function to fetch video titles from YouTube API
    const fetchVideoTitles = async (rows: any[]) => {
      const videoTitles: Record<string, string> = {}
      const uniqueVideoIds = [...new Set(rows.map((row) => row[1]).filter(Boolean))]

      // You can fetch video titles from YouTube API here
      // For now, we'll use placeholder titles
      uniqueVideoIds.forEach((videoId) => {
        videoTitles[videoId] = `Video ${videoId}`
      })

      return videoTitles
    }

    loadData()
  }, [])

  // Calculate statistics
  const categoryStats = comments.reduce((acc: any, comment: any) => {
    acc[comment.category] = (acc[comment.category] || 0) + 1
    return acc
  }, {})

  const sentimentStats = comments.reduce((acc: any, comment: any) => {
    acc[comment.sentiment] = (acc[comment.sentiment] || 0) + 1
    return acc
  }, {})

  const categoryData = Object.entries(categoryStats).map(([name, value]) => ({
    name,
    value,
    percentage: (((value as number) / comments.length) * 100).toFixed(1),
  }))

  const sentimentData = Object.entries(sentimentStats).map(([name, value]) => ({
    name,
    value,
  }))

  // Filter comments
  const filteredComments = comments.filter((comment: any) => {
    const categoryMatch = selectedCategory === "All" || comment.category === selectedCategory
    const searchMatch =
      comment.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.videoTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const sentimentMatch = sentimentFilter === "All" || comment.sentiment === sentimentFilter
    return categoryMatch && searchMatch && sentimentMatch
  })

  const COLORS: Record<string, string> = {
    Sales: "#3b82f6",
    HR: "#8b5cf6",
    Marketing: "#ec4899",
    Technical: "#14b8a6",
    "General Feedback": "#f59e0b",
    Blocked: "#ef4444",
  }

  const SENTIMENT_COLORS: Record<string, string> = {
    Positive: "#10b981",
    Neutral: "#f59e0b",
    Negative: "#ef4444",
  }

  const categories = ["All", "Sales", "HR", "Marketing", "Technical", "General Feedback", "Blocked"]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">YouTube Comments Analytics</h1>
          <p className="text-gray-600">Real-time insights from your video comments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Comments</p>
                <p className="text-3xl font-bold text-gray-900">{comments.length}</p>
              </div>
              <MessageSquare className="w-12 h-12 text-blue-500 opacity-50" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Positive</p>
                <p className="text-3xl font-bold text-gray-900">{sentimentStats.Positive || 0}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-50" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Unique Authors</p>
                <p className="text-3xl font-bold text-gray-900">{new Set(comments.map((c: any) => c.author)).size}</p>
              </div>
              <Users className="w-12 h-12 text-purple-500 opacity-50" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Blocked</p>
                <p className="text-3xl font-bold text-gray-900">{categoryStats.Blocked || 0}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-red-500 opacity-50" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Category Distribution */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Comments by Category</h2>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.percentage}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name] || "#94a3b8"} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sentiment Analysis */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Sentiment Analysis</h2>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sentimentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8">
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[entry.name] || "#94a3b8"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Filter className="inline w-4 h-4 mr-2" />
                Category Filter
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sentiment Filter</label>
              <select
                value={sentimentFilter}
                onChange={(e) => setSentimentFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Sentiments</option>
                <option value="Positive">Positive</option>
                <option value="Neutral">Neutral</option>
                <option value="Negative">Negative</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Search className="inline w-4 h-4 mr-2" />
                Search
              </label>
              <input
                type="text"
                placeholder="Search comments, authors, videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Comments Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-900">Comments ({filteredComments.length})</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Video Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Author
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Comment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Sentiment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Confidence
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredComments.map((comment: any) => (
                  <tr key={comment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-900">{comment.videoTitle}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{comment.author}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-md">
                      <div className="line-clamp-2">{comment.text || "(No comment text)"}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 text-xs font-semibold rounded-full text-white"
                        style={{ backgroundColor: COLORS[comment.category] }}
                      >
                        {comment.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 text-xs font-semibold rounded-full text-white"
                        style={{ backgroundColor: SENTIMENT_COLORS[comment.sentiment] }}
                      >
                        {comment.sentiment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{(comment.confidence * 100).toFixed(0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredComments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No comments found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
