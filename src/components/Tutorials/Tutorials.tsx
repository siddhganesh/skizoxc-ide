import { useState } from 'react'
import { TUTORIALS, type Tutorial, type TutorialStep } from '../../data/tutorialData'
import { useSettings } from '../../store/settingsStore'
import { useApp } from '../../store/appStore'
import styles from './Tutorials.module.css'

// ── Difficulty badge ───────────────────────────────────────────────────────

const difficultyConfig = {
  beginner:     { label: 'Beginner',     class: 'badge-green'  },
  intermediate: { label: 'Intermediate', class: 'badge-amber'  },
  advanced:     { label: 'Advanced',     class: 'badge-red'    },
}

// ── Step viewer ────────────────────────────────────────────────────────────

function StepView({
  tutorial,
  stepIndex,
  onComplete,
  onPrev,
  onNext,
  totalSteps,
}: {
  tutorial: Tutorial
  stepIndex: number
  onComplete: () => void
  onPrev: () => void
  onNext: () => void
  totalSteps: number
}) {
  const step = tutorial.steps[stepIndex]
  const { loadCodeSnippet } = useApp()
  const [showHint, setShowHint] = useState(false)
  const isLast = stepIndex === totalSteps - 1

  const handleLoadCode = () => {
    loadCodeSnippet(step.code)
  }

  return (
    <div className={styles.stepView}>
      {/* Step progress */}
      <div className={styles.stepProgress}>
        {tutorial.steps.map((_, i) => (
          <div key={i} className={`${styles.progressDot} ${i <= stepIndex ? styles.progressDone : ''} ${i === stepIndex ? styles.progressActive : ''}`} />
        ))}
      </div>

      {/* Step header */}
      <div className={styles.stepHeader}>
        <span className={styles.stepNum}>Step {stepIndex + 1} / {totalSteps}</span>
        <h2 className={styles.stepTitle}>{step.title}</h2>
      </div>

      {/* Explanation (with basic markdown rendering) */}
      <div className={styles.explanation}>
        {renderMarkdown(step.explanation)}
      </div>

      {/* Code */}
      <div className={styles.codeBlock}>
        <div className={styles.codeHeader}>
          <span className={styles.codeLabel}>🐍 Python</span>
          <button className={styles.loadBtn} onClick={handleLoadCode}>
            📝 Load in Editor
          </button>
        </div>
        <pre className={styles.code}>{step.code}</pre>
      </div>

      {/* Expected output */}
      {step.expectedOutput && (
        <div className={styles.expectedOutput}>
          <span className={styles.outputLabel}>Expected Output</span>
          <pre className={styles.outputContent}>{step.expectedOutput}</pre>
        </div>
      )}

      {/* Hint */}
      {step.hint && (
        <div className={styles.hintSection}>
          <button className={styles.hintToggle} onClick={() => setShowHint((h) => !h)}>
            💡 {showHint ? 'Hide hint' : 'Show hint'}
          </button>
          {showHint && (
            <div className={styles.hintContent}>{step.hint}</div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className={styles.stepNav}>
        <button
          className="btn btn-ghost"
          onClick={onPrev}
          disabled={stepIndex === 0}
        >
          ← Back
        </button>

        {isLast ? (
          <button className="btn btn-success" onClick={onComplete}>
            ✓ Complete Tutorial
          </button>
        ) : (
          <button className="btn btn-primary" onClick={onNext}>
            Next →
          </button>
        )}
      </div>
    </div>
  )
}

// ── Very basic markdown renderer ───────────────────────────────────────────

function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split('\n')
  const elements: React.ReactNode[] = []

  lines.forEach((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<p key={i} className={styles.mdBold}>{line.slice(2,-2)}</p>)
    } else if (line.startsWith('| ')) {
      // Table row (simplified)
      elements.push(<p key={i} className={styles.mdTable}>{line}</p>)
    } else if (line.startsWith('- ')) {
      elements.push(<li key={i} className={styles.mdLi}>{renderInline(line.slice(2))}</li>)
    } else if (line.trim() === '') {
      elements.push(<br key={i} />)
    } else {
      elements.push(<p key={i} className={styles.mdP}>{renderInline(line)}</p>)
    }
  })

  return <>{elements}</>
}

function renderInline(text: string): React.ReactNode {
  // Handle **bold** and `code`
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className={styles.inlineCode}>{part.slice(1, -1)}</code>
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

// ── Tutorial card ──────────────────────────────────────────────────────────

function TutorialCard({
  tutorial,
  progress,
  onClick,
}: {
  tutorial: Tutorial
  progress: number // 0 = not started, n = last step completed (1-indexed), steps.length = done
  onClick: () => void
}) {
  const { steps } = tutorial
  const isDone = progress >= steps.length
  const isInProgress = progress > 0 && !isDone
  const percentage = Math.round((progress / steps.length) * 100)
  const diff = difficultyConfig[tutorial.difficulty]

  return (
    <button className={styles.tutCard} onClick={onClick}>
      {/* Icon */}
      <div className={styles.tutCardIcon}>
        <span className={styles.tutEmoji}>{tutorial.emoji}</span>
        {isDone && <span className={styles.doneCheck}>✓</span>}
      </div>

      {/* Content */}
      <div className={styles.tutCardBody}>
        <div className={styles.tutCardTop}>
          <h3 className={styles.tutTitle}>{tutorial.title}</h3>
          <div className={styles.tutMeta}>
            <span className={`badge ${diff.class}`}>{diff.label}</span>
            <span className={styles.tutTime}>⏱ {tutorial.estimatedMinutes}m</span>
          </div>
        </div>

        <p className={styles.tutDesc}>{tutorial.description}</p>

        {/* Progress bar */}
        {(isInProgress || isDone) && (
          <div className={styles.tutProgress}>
            <div className={styles.tutProgressBar}>
              <div className={styles.tutProgressFill} style={{ width: `${percentage}%` }} />
            </div>
            <span className={styles.tutProgressLabel}>
              {isDone ? '✓ Complete' : `${progress}/${steps.length} steps`}
            </span>
          </div>
        )}

        {!isInProgress && !isDone && (
          <div className={styles.tutStart}>
            <span className={styles.tutStepsCount}>{steps.length} steps</span>
            <span className={styles.tutStartLabel}>Start →</span>
          </div>
        )}
      </div>
    </button>
  )
}

// ── Main Tutorials ─────────────────────────────────────────────────────────

export default function Tutorials() {
  const { tutorialProgress, setTutorialProgress } = useSettings()
  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null)
  const [activeStep, setActiveStep] = useState(0)

  const openTutorial = (tutorial: Tutorial) => {
    const progress = tutorialProgress[tutorial.id] ?? 0
    const startStep = Math.min(progress, tutorial.steps.length - 1)
    setActiveTutorial(tutorial)
    setActiveStep(startStep)
  }

  const closeTutorial = () => {
    setActiveTutorial(null)
  }

  const handleNext = () => {
    if (!activeTutorial) return
    const nextStep = activeStep + 1
    setActiveStep(nextStep)
    setTutorialProgress(activeTutorial.id, nextStep)
  }

  const handlePrev = () => {
    setActiveStep((s) => Math.max(0, s - 1))
  }

  const handleComplete = () => {
    if (!activeTutorial) return
    setTutorialProgress(activeTutorial.id, activeTutorial.steps.length)
    setActiveTutorial(null)
  }

  // ── Tutorial step view ──
  if (activeTutorial) {
    return (
      <div className={styles.container}>
        {/* Back bar */}
        <div className={styles.backBar}>
          <button className={styles.backBtn} onClick={closeTutorial}>
            ← Back to Tutorials
          </button>
          <span className={styles.activeTutTitle}>{activeTutorial.emoji} {activeTutorial.title}</span>
        </div>

        <div className={styles.stepContainer}>
          <StepView
            tutorial={activeTutorial}
            stepIndex={activeStep}
            totalSteps={activeTutorial.steps.length}
            onNext={handleNext}
            onPrev={handlePrev}
            onComplete={handleComplete}
          />
        </div>
      </div>
    )
  }

  // ── Tutorial list ──
  const totalDone = TUTORIALS.filter((t) => (tutorialProgress[t.id] ?? 0) >= t.steps.length).length

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <h1 className={styles.title}>Tutorials</h1>
            <p className={styles.subtitle}>
              {totalDone}/{TUTORIALS.length} completed · Interactive Python lessons
            </p>
          </div>
          <span className={styles.headerEmoji}>🎓</span>
        </div>

        {/* Overall progress */}
        <div className={styles.overallProgress}>
          <div className={styles.overallBar}>
            <div
              className={styles.overallFill}
              style={{ width: `${(totalDone / TUTORIALS.length) * 100}%` }}
            />
          </div>
          <span className={styles.overallLabel}>{Math.round((totalDone / TUTORIALS.length) * 100)}%</span>
        </div>
      </div>

      {/* Tutorial list */}
      <div className={styles.list}>
        {TUTORIALS.map((tutorial) => (
          <TutorialCard
            key={tutorial.id}
            tutorial={tutorial}
            progress={tutorialProgress[tutorial.id] ?? 0}
            onClick={() => openTutorial(tutorial)}
          />
        ))}
      </div>
    </div>
  )
}
