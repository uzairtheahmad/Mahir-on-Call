import React, { useState, useRef, useEffect, useCallback } from 'react'
import useVoiceRecorder, { DEFAULT_API_URL } from './useVoiceRecorder'
import LiveWaveform from './LiveWaveform'
import { LANGUAGES, DEFAULT_LANG, STARTERS, UI, faqText, isUrduScript } from './faq'
import { TEAM } from '../../data/site'

const LEAD = TEAM[0]
const LEAD_FIRST = LEAD.name.split(' ')[0]
// Contact form endpoint on this site (emails the message to the site owner).
const CONTACT_ENDPOINT = '/api/contact/'
const CONTACT_ERRORS = {
    email: 'Please enter a valid email address.',
    contact: 'Please enter a valid contact number (digits only).',
    message: 'Please write a message.',
    rate: 'Too many messages. Please try again in a few minutes.',
}

const LANG_KEY = 'mahir-lang'

// Split reply text into segments: plain text, **bold** and [label](url) links.
// Links may be absolute (https://…) or on this site (/path/).
function parseRich(text) {
    const segs = []
    const regex = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)|\*\*([^*]+)\*\*/g
    let last = 0
    let m
    while ((m = regex.exec(text)) !== null) {
        if (m.index > last) segs.push({ type: 'text', content: text.slice(last, m.index) })
        if (m[1]) segs.push({ type: 'link', content: m[1], url: m[2] })
        else segs.push({ type: 'bold', content: m[3] })
        last = m.index + m[0].length
    }
    if (last < text.length) segs.push({ type: 'text', content: text.slice(last) })
    return segs
}

// Break segments into word-sized units for the typing effect (a link stays whole).
function toUnits(segs, rtl) {
    const units = []
    segs.forEach((seg) => {
        // A link stays whole; so does a Latin bold run (phone, email) inside Urdu.
        if (seg.type === 'link' || (rtl && seg.type === 'bold' && !isUrduScript(seg.content))) units.push(seg)
        else seg.content.split(/(?<=\s)/).forEach((w) => w && units.push({ ...seg, content: w }))
    })
    return units
}

function renderUnit(u, key) {
    if (u.type === 'link') {
        const external = /^https?:/.test(u.url)
        return (
            <a
                key={key}
                href={u.url}
                className="text-primary font-semibold underline underline-offset-2 break-words"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
                {u.content}
            </a>
        )
    }
    if (u.type === 'bold') {
        const ltr = !isUrduScript(u.content) && /[A-Za-z0-9]/.test(u.content)
        return <strong key={key} className="font-semibold" {...(ltr ? { dir: 'ltr' } : {})}>{u.content}</strong>
    }
    return <span key={key}>{u.content}</span>
}

// Render text with markdown links and bold. Used in bot bubbles.
function RichText({ text }) {
    return <>{parseRich(text).map((seg, i) => renderUnit(seg, i))}</>
}

// Reveal a reply word by word, as if Mahir were typing it, then call onDone.
function TypingText({ text, onDone, onTick }) {
    const units = React.useMemo(() => toUnits(parseRich(text), isUrduScript(text)), [text])
    const [shown, setShown] = useState(0)
    const doneRef = useRef(false)

    useEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        if (reduce) {
            setShown(units.length)
            return
        }
        let i = 0
        let timer
        const step = () => {
            i += 1
            setShown(i)
            if (i < units.length) {
                // Slight jitter, and a beat after sentence ends, so it feels typed.
                const prev = units[i - 1].content || ''
                timer = setTimeout(step, /[.!?:]\s*$/.test(prev) ? 220 : 38 + Math.random() * 40)
            }
        }
        timer = setTimeout(step, 60)
        return () => clearTimeout(timer)
    }, [units])

    useEffect(() => {
        onTick?.()
        if (shown >= units.length && !doneRef.current) {
            doneRef.current = true
            onDone?.()
        }
    }, [shown, units.length])

    return (
        <>
            {units.slice(0, shown).map((u, i) => renderUnit(u, i))}
            {shown < units.length && (
                <span className="inline-block w-[2px] h-[1em] -mb-[2px] ml-0.5 bg-primary align-middle animate-pulse" aria-hidden="true" />
            )}
        </>
    )
}

const ChatIcon = (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
)

const MicIcon = (props) => (
    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
)

const StopIcon = (props) => (
    <svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" {...props}>
        <rect x="5" y="5" width="10" height="10" rx="1.5" />
    </svg>
)

export default function ChatWidget({ apiUrl = DEFAULT_API_URL, aboutHref = '/about/' }) {
    const API_URL = (apiUrl || DEFAULT_API_URL).replace(/\/$/, '')
    const [isOpen, setIsOpen] = useState(false)
    const [showContactForm, setShowContactForm] = useState(false)
    const [input, setInput] = useState('')
    const [playingId, setPlayingId] = useState(null)
    const [serverOnline, setServerOnline] = useState(null) // null = unknown
    const [showTop, setShowTop] = useState(false)
    const [onAbout, setOnAbout] = useState(false)
    const [lang, setLang] = useState(DEFAULT_LANG)
    const [confirmClear, setConfirmClear] = useState(false)
    const t = UI[lang] || UI.en
    const keepChattingRef = useRef(null)

    // Remember the visitor's chat language between visits.
    useEffect(() => {
        try {
            const saved = localStorage.getItem(LANG_KEY)
            if (saved && UI[saved]) setLang(saved)
        } catch {}
    }, [])
    const changeLang = (next) => {
        setLang(next)
        try { localStorage.setItem(LANG_KEY, next) } catch {}
    }

    // Custom Message form state
    const [formEmail, setFormEmail] = useState('')
    const [formContact, setFormContact] = useState('')
    const [formMessage, setFormMessage] = useState('')
    const [formStatus, setFormStatus] = useState('idle')
    const [formError, setFormError] = useState('')
    const [formTrap, setFormTrap] = useState('')
    const [sentTo, setSentTo] = useState('')

    const {
        status,
        messages,
        errorMessage,
        analyserRef,
        startRecording,
        stopRecording,
        sendTextQuery,
        answerFromFaq,
        finishTyping,
        reset,
    } = useVoiceRecorder({ autoPlay: false, apiUrl: API_URL, lang })

    const messagesEndRef = useRef(null)
    const audioRef = useRef(null)
    const inputRef = useRef(null)
    const launcherRef = useRef(null)
    const panelRef = useRef(null)

    const scrollToEnd = useCallback((smooth = true) => {
        messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' })
    }, [])

    useEffect(() => {
        scrollToEnd()
    }, [messages, status, scrollToEnd])

    // "Back to top" button, shown once the visitor has scrolled a screen down.
    useEffect(() => {
        setOnAbout(window.location.pathname.replace(/\/$/, '') === aboutHref.replace(/\/$/, ''))
        const onScroll = () => setShowTop(window.scrollY > window.innerHeight)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [aboutHref])

    // Check whether the bot server is reachable when the panel opens.
    useEffect(() => {
        if (!isOpen || serverOnline === true) return
        const ctrl = new AbortController()
        const timer = setTimeout(() => ctrl.abort(), 5000)
        fetch(`${API_URL}/health`, { signal: ctrl.signal })
            .then((r) => setServerOnline(r.ok))
            .catch(() => setServerOnline(false))
            .finally(() => clearTimeout(timer))
        return () => { clearTimeout(timer); ctrl.abort() }
    }, [isOpen, API_URL, serverOnline])

    const isListening = status === 'listening'
    const isProcessing = status === 'processing'
    const isPlaying = playingId !== null

    const stopCurrentAudio = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current = null
        }
        setPlayingId(null)
    }, [])

    const playMessage = (msg) => {
        stopCurrentAudio()
        if (!msg.audioUrl) return
        const audio = new Audio(msg.audioUrl)
        audioRef.current = audio
        audio.onended = () => {
            audioRef.current = null
            setPlayingId(null)
        }
        audio.play().catch(() => {
            audioRef.current = null
            setPlayingId(null)
        })
        setPlayingId(msg.id)
    }

    const handleSpeakerClick = (msg) => {
        if (playingId === msg.id) stopCurrentAudio()
        else playMessage(msg)
    }

    const handleMicClick = () => {
        if (isProcessing) return
        if (isPlaying) {
            stopCurrentAudio()
            return
        }
        if (isListening) stopRecording()
        else startRecording()
    }

    const handleSendText = () => {
        const text = input.trim()
        if (!text || isProcessing) return
        sendTextQuery(text)
        setInput('')
        inputRef.current?.focus()
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendText()
        }
    }

    const handleOpen = () => {
        setIsOpen(true)
        // Focus the input once the panel has rendered.
        requestAnimationFrame(() => inputRef.current?.focus())
    }

    const handleClose = useCallback(() => {
        setIsOpen(false)
        if (isListening) stopRecording()
        stopCurrentAudio()
        requestAnimationFrame(() => launcherRef.current?.focus())
    }, [isListening, stopRecording, stopCurrentAudio])

    // Other parts of the page (e.g. "Ask Mahir" buttons) open the panel with this event.
    useEffect(() => {
        const open = () => handleOpen()
        window.addEventListener('mahir:open', open)
        return () => window.removeEventListener('mahir:open', open)
    }, [])

    // Escape closes the panel.
    useEffect(() => {
        if (!isOpen) return
        const onKey = (e) => {
            if (e.key !== 'Escape') return
            if (confirmClear) setConfirmClear(false)
            else handleClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isOpen, handleClose, confirmClear])

    // Put focus on the safe choice when the delete warning opens.
    useEffect(() => {
        if (confirmClear) requestAnimationFrame(() => keepChattingRef.current?.focus())
    }, [confirmClear])

    const handleClearChat = () => {
        stopCurrentAudio()
        reset()
        setConfirmClear(false)
        requestAnimationFrame(() => inputRef.current?.focus())
    }

    const resetContactForm = () => {
        setFormEmail('')
        setFormContact('')
        setFormMessage('')
        setFormTrap('')
        setFormStatus('idle')
        setFormError('')
    }

    const handleToggleContactForm = () => {
        setShowContactForm((prev) => {
            const next = !prev
            if (!next) resetContactForm()
            return next
        })
    }

    const handleSubmitContactForm = async (e) => {
        e.preventDefault()
        const email = formEmail.trim()
        const contact = formContact.trim()
        const message = formMessage.trim()
        if (!email || !contact || !message) {
            setFormError('All fields are required.')
            setFormStatus('error')
            return
        }
        setFormStatus('sending')
        setFormError('')
        try {
            const res = await fetch(CONTACT_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, contact, message, website: formTrap }),
            })
            if (!res.ok) {
                const err = await res.json().catch(() => ({}))
                throw new Error(CONTACT_ERRORS[err.error] || '')
            }
            setSentTo(email)
            setFormStatus('success')
            setFormEmail('')
            setFormContact('')
            setFormMessage('')
        } catch (err) {
            setFormStatus('error')
            setFormError(err.message || "Your message couldn't be sent right now. Please try again in a minute.")
        }
    }

    const hasText = input.trim().length > 0

    // Floating dock: back-to-top, About (sticky), and the chat launcher.
    if (!isOpen) {
        return (
            <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 print:hidden">
                <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className={`w-10 h-10 grid place-items-center bg-navy/80 text-white hover:bg-primary transition-all duration-300 cursor-pointer ${showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
                    aria-label="Back to top"
                    tabIndex={showTop ? 0 : -1}
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m6 15 6-6 6 6" />
                    </svg>
                </button>
                <div className="flex items-center gap-3">
                    {!onAbout && (
                        <a
                            href={aboutHref}
                            className="group h-11 sm:h-12 pl-3.5 pr-4 rounded-full bg-navy text-white shadow-lg hover:shadow-xl hover:bg-[#1b2f3b] transition-all duration-300 flex items-center gap-2 text-[13px] font-semibold tracking-wide border border-white/10"
                            aria-label="About this project and the team"
                        >
                            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
                            </svg>
                            <span>About</span>
                        </a>
                    )}
                    <button
                        ref={launcherRef}
                        type="button"
                        onClick={handleOpen}
                        className="relative w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:shadow-xl hover:scale-105 hover:bg-primary-dark transition-all duration-300 flex items-center justify-center cursor-pointer"
                        aria-label="Open Mahir, the Urdu voice assistant"
                        aria-haspopup="dialog"
                    >
                        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping [animation-duration:2.5s] motion-reduce:hidden" aria-hidden="true" />
                        <ChatIcon className="relative w-6 h-6" />
                    </button>
                </div>
            </div>
        )
    }

    // Chat panel
    return (
        <div
            ref={panelRef}
            role="dialog"
            aria-modal="false"
            aria-label="Mahir voice assistant"
            className="mahir-panel fixed z-50 inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:h-[min(640px,calc(100dvh-3rem))] sm:rounded-xl bg-surface sm:border border-border shadow-2xl flex flex-col overflow-hidden font-sans text-text-primary chat-panel-in"
        >
            {/* Header */}
            <div className="px-4 py-3 bg-navy flex items-center justify-between shrink-0 border-b-2 border-primary">
                <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-primary/15 text-primary grid place-items-center shrink-0">
                        <MicIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                        <h2 className="text-white font-bold text-sm tracking-wide leading-tight">Mahir</h2>
                        <p className="text-[11px] leading-tight text-white/60 flex items-center gap-1.5 whitespace-nowrap overflow-hidden">
                            <span className={`inline-block w-1.5 h-1.5 rounded-full ${serverOnline === false ? 'bg-red-400' : serverOnline ? 'bg-emerald-400' : 'bg-white/40'}`} aria-hidden="true" />
                            <span className="truncate">{serverOnline === false ? t.offline : t.status}</span>
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                    <label className="relative flex items-center mr-1" title={t.language}>
                        <span className="sr-only">{t.language}</span>
                        <svg className="pointer-events-none absolute left-2 w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
                        </svg>
                        <select
                            value={lang}
                            onChange={(e) => changeLang(e.target.value)}
                            className="appearance-none bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-lg pl-7 pr-6 py-1.5 border border-white/15 focus:outline-none focus:border-primary transition-colors cursor-pointer"
                        >
                            {LANGUAGES.map((l) => (
                                <option key={l.id} value={l.id} className="text-[#222] bg-white">{l.label}</option>
                            ))}
                        </select>
                        <svg className="pointer-events-none absolute right-1.5 w-3 h-3 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                        </svg>
                    </label>
                    {messages.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setConfirmClear(true)}
                            className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                            title={t.clearTitle}
                            aria-label={t.clearTitle}
                            aria-haspopup="dialog"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleToggleContactForm}
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${showContactForm ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                        title="Send a custom message"
                        aria-label="Send a custom message"
                        aria-pressed={showContactForm}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        title="Close"
                        aria-label="Close assistant"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            {serverOnline === false && (
                <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-900 text-xs leading-relaxed shrink-0" role="status">
                    <span lang={lang === 'ur' ? 'ur' : undefined} dir={lang === 'ur' ? 'rtl' : undefined} className="block">{t.offlineBanner}</span>
                </div>
            )}

            {showContactForm ? (
                <div className="flex-1 overflow-y-auto px-5 py-5 bg-background flex flex-col">
                    <div className="mb-4">
                        <h3 className="text-sm font-bold text-text-primary">Send a custom message</h3>
                        <p className="text-xs text-text-muted mt-1">Leave your details and {LEAD_FIRST} will get back to you.</p>
                    </div>

                    {formStatus === 'success' ? (
                        <div className="px-4 py-4 rounded-lg bg-green-50 border border-green-200 text-center" role="status">
                            <p className="text-green-800 text-sm font-bold">Your message has been sent to {LEAD_FIRST}.</p>
                            <p className="text-green-700/80 text-xs mt-1">{LEAD_FIRST} will get back to you{sentTo ? ` at ${sentTo}` : ''} soon.</p>
                            <button
                                type="button"
                                onClick={resetContactForm}
                                className="mt-3 text-primary text-xs font-bold uppercase tracking-widest hover:underline cursor-pointer"
                            >
                                Send another
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmitContactForm} className="space-y-3" noValidate>
                            {/* Left empty by people; bots that fill every field are ignored. */}
                            <div className="hidden" aria-hidden="true">
                                <label htmlFor="mahir-website">Website</label>
                                <input id="mahir-website" type="text" tabIndex={-1} autoComplete="off" value={formTrap} onChange={(e) => setFormTrap(e.target.value)} />
                            </div>
                            <div>
                                <label htmlFor="mahir-email" className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Email</label>
                                <input
                                    id="mahir-email"
                                    type="email"
                                    autoComplete="email"
                                    value={formEmail}
                                    onChange={(e) => setFormEmail(e.target.value)}
                                    placeholder="example@gmail.com"
                                    disabled={formStatus === 'sending'}
                                    className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-text-primary text-base sm:text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                                />
                            </div>
                            <div>
                                <label htmlFor="mahir-phone" className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Contact Number</label>
                                <input
                                    id="mahir-phone"
                                    type="tel"
                                    inputMode="numeric"
                                    autoComplete="tel"
                                    value={formContact}
                                    onChange={(e) => setFormContact(e.target.value.replace(/\D/g, ''))}
                                    placeholder="923001234567"
                                    disabled={formStatus === 'sending'}
                                    className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-text-primary text-base sm:text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                                />
                            </div>
                            <div>
                                <label htmlFor="mahir-message" className="block text-[11px] font-bold text-text-muted uppercase tracking-widest mb-1.5">Message</label>
                                <textarea
                                    id="mahir-message"
                                    value={formMessage}
                                    onChange={(e) => setFormMessage(e.target.value)}
                                    placeholder="How can we help?"
                                    disabled={formStatus === 'sending'}
                                    rows={5}
                                    className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-text-primary text-base sm:text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors resize-none disabled:opacity-50"
                                />
                            </div>

                            {formStatus === 'error' && formError && (
                                <div className="px-3 py-2 rounded-lg bg-red-50 border border-red-100" role="alert">
                                    <p className="text-red-700 text-xs font-bold text-center">{formError}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={formStatus === 'sending'}
                                className="w-full py-2.5 rounded-lg bg-navy text-white text-sm font-bold uppercase tracking-widest hover:bg-primary transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {formStatus === 'sending' ? 'Sending…' : 'Send Message'}
                            </button>
                        </form>
                    )}

                    <p className="mt-auto pt-6 text-center text-xs leading-relaxed text-text-muted">
                        Built and managed by{' '}
                        <a
                            href={LEAD.profile}
                            target="_blank"
                            rel="noopener"
                            className="font-bold text-primary hover:underline"
                        >
                            {LEAD.name}
                        </a>
                        , making FAST Peshawar admissions help easy to reach for every student.
                    </p>
                </div>
            ) : (
                <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background" aria-live="polite">
                        {messages.length === 0 && status !== 'listening' && !isProcessing && (
                            <div className="flex flex-col items-center justify-center h-full select-none text-center px-6">
                                <svg
                                    className="waving-hand w-14 h-14 text-primary"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15m.002 0h-.002" />
                                </svg>
                                <p lang={lang === 'ur' ? 'ur' : undefined} dir={lang === 'ur' ? 'rtl' : undefined} className="mt-5 text-text-primary text-sm font-bold">{t.welcomeTitle}</p>
                                <p lang={lang === 'ur' ? 'ur' : undefined} dir={lang === 'ur' ? 'rtl' : undefined} className="mt-1 text-text-muted text-xs font-medium">
                                    {t.welcomeBody}
                                </p>
                            </div>
                        )}

                        {messages.map((msg, index) => {
                            const isUser = msg.role === 'user'
                            const isLast = index === messages.length - 1
                            const hasAudio = Boolean(msg.audioUrl)
                            const thisPlaying = playingId === msg.id
                            return (
                                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                                    <div className={`relative max-w-[85%] ${isUser
                                        ? 'bg-primary text-white rounded-2xl rounded-br-sm px-4 py-2.5'
                                        : `bg-surface border border-border text-text-primary rounded-2xl rounded-bl-sm px-4 py-2.5${hasAudio ? ' pr-11' : ''}`
                                        }`}>
                                        <p
                                            className="text-sm leading-relaxed whitespace-pre-wrap"
                                            {...(isUrduScript(msg.text) ? { lang: 'ur', dir: 'rtl' } : { dir: 'auto' })}
                                        >
                                            {isUser
                                                ? msg.text
                                                : msg.animate
                                                    ? <TypingText text={msg.text} onDone={() => finishTyping(msg.id)} onTick={() => scrollToEnd(false)} />
                                                    : <RichText text={msg.text} />}
                                        </p>
                                        {!isUser && hasAudio && (
                                            <button
                                                type="button"
                                                onClick={() => handleSpeakerClick(msg)}
                                                className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${thisPlaying
                                                    ? 'bg-primary text-white border border-primary'
                                                    : 'bg-surface border border-border text-primary hover:bg-primary hover:text-white hover:border-primary'
                                                    }`}
                                                title={thisPlaying ? 'Stop audio' : 'Play audio'}
                                                aria-label={thisPlaying ? 'Stop audio' : 'Play answer aloud'}
                                            >
                                                {thisPlaying ? (
                                                    <StopIcon className="w-3 h-3" />
                                                ) : (
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                                    </svg>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                    <span className={`mt-1 text-[10px] text-text-muted font-medium ${isUser ? 'mr-1' : 'ml-1'}`}>
                                        {msg.timestamp}
                                    </span>
                                    {!isUser && isLast && msg.showFollowUps && msg.followUps?.length > 0 && !isProcessing && (
                                        <div className="mt-3 w-full" role="group" aria-label="Suggested follow-up questions">
                                            <p lang={lang === 'ur' ? 'ur' : undefined} className="followup-in text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1.5 ml-1">{t.followUps}</p>
                                            <div className="flex flex-col items-start gap-1.5">
                                                {msg.followUps.map((fid, i) => (
                                                    <button
                                                        type="button"
                                                        key={fid}
                                                        onClick={() => answerFromFaq(fid)}
                                                        style={{ animationDelay: `${120 + i * 140}ms` }}
                                                        className="followup-in group max-w-[92%] flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light border border-primary/25 text-primary text-xs font-semibold text-left hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
                                                    >
                                                        <span lang={lang === 'ur' ? 'ur' : undefined} dir={lang === 'ur' ? 'rtl' : undefined}>{faqText(fid, lang).q}</span>
                                                        <svg className={`w-3 h-3 shrink-0 opacity-70 group-hover:opacity-100${lang === 'ur' ? ' -scale-x-100' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                                        </svg>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}

                        {isProcessing && (
                            <div className="flex flex-col items-start" aria-label="Mahir is thinking">
                                <div className="bg-surface border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-pulse" />
                                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-pulse [animation-delay:150ms]" />
                                    <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-pulse [animation-delay:300ms]" />
                                </div>
                            </div>
                        )}

                        {isListening && (
                            <div className="flex justify-center">
                                <div className="px-4 py-2 rounded-full bg-primary/10 animate-pulse">
                                    <span lang={lang === 'ur' ? 'ur' : undefined} className="text-primary text-xs font-bold">{t.listening}</span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {errorMessage && (
                        <div className="px-4 py-2 bg-red-50 border-t border-red-100 shrink-0" role="alert">
                            <p className="text-red-700 text-[11px] font-bold text-center">{errorMessage}</p>
                        </div>
                    )}

                    {messages.length === 0 && !isProcessing && (
                        <div className="px-3 pt-2 pb-1 bg-surface shrink-0 space-y-1.5 border-t border-border">
                            {STARTERS.map((id) => (
                                <button
                                    type="button"
                                    key={id}
                                    onClick={() => answerFromFaq(id)}
                                    disabled={isListening}
                                    className="group w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-background border border-border text-left text-text-secondary hover:border-primary/50 hover:bg-primary-light hover:text-primary transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span lang={lang === 'ur' ? 'ur' : undefined} dir={lang === 'ur' ? 'rtl' : undefined} className="text-xs font-medium truncate">{faqText(id, lang).q}</span>
                                    <svg className="w-3.5 h-3.5 shrink-0 text-text-muted group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <polyline points="9 10 4 15 9 20" />
                                        <path d="M20 4v7a4 4 0 0 1-4 4H4" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input row: text + send/mic */}
                    <div className="px-3 py-3 border-t border-border bg-surface shrink-0 flex items-center gap-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                        <label htmlFor="mahir-input" className="sr-only">Type your question</label>
                        <input
                            id="mahir-input"
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={t.placeholder}
                            dir={lang === 'ur' ? 'rtl' : 'auto'}
                            disabled={isListening || isProcessing}
                            autoComplete="off"
                            className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-background border border-border text-text-primary text-base sm:text-sm placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                        />

                        {hasText && !isListening && !isPlaying ? (
                            <button
                                type="button"
                                onClick={handleSendText}
                                disabled={isProcessing}
                                className="w-11 h-11 shrink-0 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer hover:bg-primary-dark transition-all disabled:opacity-50"
                                aria-label="Send"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M3.105 3.105a.75.75 0 01.841-.142l13.25 6.625a.75.75 0 010 1.343l-13.25 6.625a.75.75 0 01-1.03-.966L5.26 10 2.916 4.41a.75.75 0 01.19-1.305zM5.87 10.75l-1.77 4.216 10.07-5.035-10.07-5.035 1.77 4.216h4.88a.75.75 0 010 1.5H5.87z" />
                                </svg>
                            </button>
                        ) : (
                            <div className="relative flex items-center justify-center shrink-0 w-11 h-11">
                                {isListening && (
                                    <LiveWaveform analyserRef={analyserRef} size={60} innerRadius={24} maxBarLength={10} barCount={24} />
                                )}
                                <button
                                    type="button"
                                    onClick={handleMicClick}
                                    disabled={isProcessing}
                                    className={`relative z-10 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-all ${isListening
                                        ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30'
                                        : isProcessing
                                            ? 'bg-background border-2 border-border border-dashed text-text-muted cursor-not-allowed'
                                            : isPlaying
                                                ? 'bg-primary text-white speaking-pulse'
                                                : 'bg-primary/10 text-primary hover:bg-primary hover:text-white border-2 border-primary/20 hover:border-primary'
                                        }`}
                                    aria-label={isListening ? 'Stop recording' : isPlaying ? 'Stop audio' : 'Ask by voice'}
                                >
                                    {isProcessing ? (
                                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                            <circle className="opacity-10" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                    ) : isListening || isPlaying ? (
                                        <StopIcon className="w-3.5 h-3.5" />
                                    ) : (
                                        <MicIcon className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Delete-chat warning, shown over the panel */}
            {confirmClear && (
                <div className="absolute inset-0 z-10 grid place-items-center p-6 bg-navy/60 backdrop-blur-[2px] confirm-fade-in">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="mahir-clear-title"
                        aria-describedby="mahir-clear-body"
                        lang={lang === 'ur' ? 'ur' : undefined}
                        dir={lang === 'ur' ? 'rtl' : undefined}
                        className="w-full max-w-[320px] rounded-xl bg-surface shadow-2xl border border-border p-5 text-center confirm-pop-in"
                    >
                        <span className="mx-auto w-12 h-12 rounded-full bg-red-50 text-red-600 grid place-items-center" aria-hidden="true">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                            </svg>
                        </span>
                        <h3 id="mahir-clear-title" className="mt-3 text-base font-bold text-text-primary">{t.clearTitle}</h3>
                        <p id="mahir-clear-body" className="mt-1.5 text-xs leading-relaxed text-text-muted">{t.clearBody}</p>
                        <div className="mt-5 flex flex-col gap-2">
                            <button
                                type="button"
                                onClick={handleClearChat}
                                className="w-full py-2.5 rounded-lg bg-red-600 text-white text-sm font-bold hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors cursor-pointer"
                            >
                                {t.clearYes}
                            </button>
                            <button
                                ref={keepChattingRef}
                                type="button"
                                onClick={() => setConfirmClear(false)}
                                className="w-full py-2.5 rounded-lg bg-surface border border-border text-text-primary text-sm font-semibold hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors cursor-pointer"
                            >
                                {t.clearNo}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
