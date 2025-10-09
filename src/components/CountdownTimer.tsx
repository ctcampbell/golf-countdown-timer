import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Clock } from '@phosphor-icons/react'

interface TimeRemaining {
  hours: number
  minutes: number
  seconds: number
  total: number
}

function CountdownTimer() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({ hours: 0, minutes: 0, seconds: 0, total: 0 })
  const [targetDate, setTargetDate] = useState<Date | null>(null)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const datetimeParam = urlParams.get('datetime')

    // Default to "23rd October 2025 12:00PM" if no parameter provided
    const defaultDatetime = '2025-10-23T12:00:00'
    const dateToUse = datetimeParam || defaultDatetime

    try {
      const parsedDate = new Date(dateToUse)
      if (isNaN(parsedDate.getTime())) {
        throw new Error('Invalid date format')
      }
      setTargetDate(parsedDate)
      setError('')
    } catch (err) {
      setError('Invalid datetime format. Please use ISO format: YYYY-MM-DDTHH:MM:SS')
    }
  }, [])

  useEffect(() => {
    if (!targetDate) return

    const updateCountdown = () => {
      const now = new Date().getTime()
      const target = targetDate.getTime()
      const difference = target - now

      if (difference <= 0) {
        setTimeRemaining({ hours: 0, minutes: 0, seconds: 0, total: 0 })
        return
      }

      const hours = Math.floor(difference / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeRemaining({ hours, minutes, seconds, total: difference })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center">
          <Clock size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-xl font-semibold mb-2 text-foreground">Configuration Required</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">{error}</p>
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">
              Example: ?datetime=2024-12-25T18:00:00
            </p>
          </div>
        </Card>
      </div>
    )
  }

  const isFinished = timeRemaining.total <= 0 && targetDate

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg text-center">
        <h1 className="text-2xl md:text-3xl font-medium text-foreground mb-8 tracking-normal">
          Time until the Hulk appears
        </h1>
        
        <Card className="p-8 md:p-12 shadow-lg border-2">
          {isFinished ? (
            <div className="space-y-4">
              <div className="text-6xl md:text-7xl font-bold text-accent tracking-tight">
                00:00:00
              </div>
              <p className="text-xl font-medium text-primary">The Hulk has appeared!</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent tracking-tight font-mono">
                {String(timeRemaining.hours).padStart(2, '0')}:
                {String(timeRemaining.minutes).padStart(2, '0')}:
                {String(timeRemaining.seconds).padStart(2, '0')}
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Hours
                  </div>
                  <div className="text-lg font-semibold text-foreground">
                    {timeRemaining.hours}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Minutes
                  </div>
                  <div className="text-lg font-semibold text-foreground">
                    {timeRemaining.minutes}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Seconds
                  </div>
                  <div className="text-lg font-semibold text-foreground">
                    {timeRemaining.seconds}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {targetDate && (
          <p className="mt-6 text-sm text-muted-foreground">
            Target: {targetDate.toLocaleDateString()} at {targetDate.toLocaleTimeString()}
          </p>
        )}
      </div>
    </div>
  )
}

export default CountdownTimer