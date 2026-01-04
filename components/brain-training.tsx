"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles, Trophy, Brain } from "lucide-react"
import type { Profile } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"

interface BrainTrainingProps {
  onBack: () => void
  profile: Profile | null
}

type GameState = "menu" | "memory-game" | "focus-game" | "completed"
interface GameCard {
  id: number
  symbol: string
  isFlipped: boolean
  isMatched: boolean
}

export function BrainTraining({ onBack, profile }: BrainTrainingProps) {
  const [gameState, setGameState] = useState<GameState>("menu")
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [isActive, setIsActive] = useState(false)

  // Memory Game State
  const [cards, setCards] = useState<GameCard[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  // Focus Game State
  const [targetNumber, setTargetNumber] = useState(1)
  const [numbers, setNumbers] = useState<number[]>([])
  const [focusScore, setFocusScore] = useState(0)

  // Initialize Memory Game
  useEffect(() => {
    if (gameState === "memory-game") {
      initializeMemoryGame()
    }
  }, [gameState])

  // Initialize Focus Game
  useEffect(() => {
    if (gameState === "focus-game") {
      initializeFocusGame()
    }
  }, [gameState])

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (isActive && timeLeft > 0 && (gameState === "memory-game" || gameState === "focus-game")) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      handleGameComplete()
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, gameState])

  const initializeMemoryGame = () => {
    const symbols = ["🧠", "💪", "🌟", "🎯", "🔥", "⚡", "🌈", "✨"]
    const gameCards: GameCard[] = []
    symbols.forEach((symbol, index) => {
      gameCards.push(
        { id: index * 2, symbol, isFlipped: false, isMatched: false },
        { id: index * 2 + 1, symbol, isFlipped: false, isMatched: false },
      )
    })
    setCards(gameCards.sort(() => Math.random() - 0.5))
    setMoves(0)
    setScore(0)
    setTimeLeft(60)
    setIsActive(true)
  }

  const initializeFocusGame = () => {
    setTargetNumber(1)
    setFocusScore(0)
    setTimeLeft(60)
    generateNumbers()
    setIsActive(true)
  }

  const generateNumbers = () => {
    const nums = Array.from({ length: 20 }, () => Math.floor(Math.random() * 30) + 1)
    setNumbers(nums)
  }

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2) return
    if (cards[id].isFlipped || cards[id].isMatched) return

    const newCards = [...cards]
    newCards[id].isFlipped = true
    setCards(newCards)

    const newFlipped = [...flippedCards, id]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(moves + 1)
      const [first, second] = newFlipped
      if (cards[first].symbol === cards[second].symbol) {
        setTimeout(() => {
          const matched = [...cards]
          matched[first].isMatched = true
          matched[second].isMatched = true
          setCards(matched)
          setScore(score + 10)
          setFlippedCards([])

          if (matched.every((card) => card.isMatched)) {
            handleGameComplete()
          }
        }, 500)
      } else {
        setTimeout(() => {
          const unflipped = [...cards]
          unflipped[first].isFlipped = false
          unflipped[second].isFlipped = false
          setCards(unflipped)
          setFlippedCards([])
        }, 1000)
      }
    }
  }

  const handleNumberClick = (num: number) => {
    if (num === targetNumber) {
      setFocusScore(focusScore + 1)
      setTargetNumber(targetNumber + 1)
      generateNumbers()
    }
  }

  const handleGameComplete = async () => {
    setIsActive(false)
    setGameState("completed")

    if (profile?.id && profile.id !== "admin") {
      const supabase = createClient()
      await supabase.from("routines").insert({
        user_id: profile.id,
        routine_type: "brain_training",
        duration_minutes: gameState === "memory-game" ? Math.round((60 - timeLeft) / 60) : 1,
        completed_at: new Date().toISOString(),
      })
    }
  }

  if (gameState === "completed") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-red-600 p-4 pb-24 flex items-center justify-center">
        <Card className="max-w-md w-full bg-white/95 backdrop-blur border-0 shadow-2xl">
          <CardContent className="p-8 text-center">
            <Trophy className="h-20 w-20 text-amber-500 mx-auto mb-4 animate-bounce" />
            <h2 className="text-3xl font-bold mb-2">Great Job!</h2>
            <p className="text-muted-foreground mb-6">You completed your brain training session</p>
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 mb-6">
              <div className="text-4xl font-bold text-pink-600 mb-1">{score || focusScore}</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
            </div>
            <Button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg py-6"
            >
              Back to Morning Routine
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState === "memory-game") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-red-600 p-4 pb-24">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between text-white mb-6">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-white/20">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{timeLeft}s</div>
                <div className="text-xs text-pink-200">Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{moves}</div>
                <div className="text-xs text-pink-200">Moves</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{score}</div>
                <div className="text-xs text-pink-200">Score</div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-4 text-center">Memory Match</h2>
          <p className="text-pink-100 text-center mb-6">Find matching pairs to strengthen your memory</p>

          <div className="grid grid-cols-4 gap-3">
            {cards.map((card, index) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(index)}
                disabled={card.isMatched}
                className={`aspect-square rounded-xl text-4xl font-bold transition-all transform ${
                  card.isFlipped || card.isMatched
                    ? "bg-white text-pink-600 shadow-lg scale-105"
                    : "bg-white/30 backdrop-blur hover:bg-white/40 hover:scale-105"
                } ${card.isMatched ? "opacity-50" : ""}`}
              >
                {card.isFlipped || card.isMatched ? card.symbol : "?"}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (gameState === "focus-game") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-red-600 p-4 pb-24">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between text-white mb-6">
            <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-white/20">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{timeLeft}s</div>
                <div className="text-xs text-pink-200">Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{focusScore}</div>
                <div className="text-xs text-pink-200">Score</div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2 text-center">Focus Challenge</h2>
          <p className="text-pink-100 text-center mb-6">
            Click numbers in order from <span className="font-bold text-white">{targetNumber}</span> upward
          </p>

          <div className="grid grid-cols-5 gap-3">
            {numbers.map((num, index) => (
              <button
                key={index}
                onClick={() => handleNumberClick(num)}
                className="aspect-square rounded-xl bg-white/30 backdrop-blur hover:bg-white/40 text-2xl font-bold text-white transition-all transform hover:scale-110 active:scale-95"
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-red-600 p-4 pb-24">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 text-white mb-8">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-white/20">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Brain Training</h1>
            <p className="text-pink-100">Choose your cognitive exercise</p>
          </div>
        </div>

        <Card
          className="bg-white/95 backdrop-blur border-0 shadow-2xl cursor-pointer hover:shadow-3xl transform hover:scale-[1.02] transition-all"
          onClick={() => setGameState("memory-game")}
        >
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <div>
                <CardTitle>Memory Match</CardTitle>
                <CardDescription>Improve recall and working memory</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Find matching pairs of symbols to strengthen memory pathways.
            </p>
          </CardContent>
        </Card>

        <Card
          className="bg-white/95 backdrop-blur border-0 shadow-2xl cursor-pointer hover:shadow-3xl transform hover:scale-[1.02] transition-all"
          onClick={() => setGameState("focus-game")}
        >
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <div>
                <CardTitle>Focus Challenge</CardTitle>
                <CardDescription>Enhance concentration and attention</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Click numbers in sequence to train sustained focus and mental clarity.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
