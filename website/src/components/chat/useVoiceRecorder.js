import { useState, useRef, useCallback, useEffect } from 'react'
import { UI, DEFAULT_LANG, faqText, exactFaq, matchFaq, pickFollowUps } from './faq'

export const DEFAULT_API_URL = 'http://localhost:8000'
const MAX_SECONDS = 30

function makeId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

// A fetch that never reached the server throws a TypeError ("Failed to fetch").
function friendlyError(err) {
    if (err instanceof TypeError) return "Mahir's server can't be reached right now. Please try again later."
    if (err?.message?.startsWith('Could not detect')) return err.message
    return 'Something went wrong. Please try again.'
}

function nowTimestamp() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export default function useVoiceRecorder(options = {}) {
    const { autoPlay = true, apiUrl = DEFAULT_API_URL, lang = DEFAULT_LANG } = options
    const API_URL = (apiUrl || DEFAULT_API_URL).replace(/\/$/, '')

    const [status, setStatus] = useState('idle')
    // idle | listening | processing | responding | error
    const [messages, setMessages] = useState([])
    const [timer, setTimer] = useState(0)
    const [errorMessage, setErrorMessage] = useState('')
    const [audioUrl, setAudioUrl] = useState(null)

    const recorderRef = useRef(null)
    const chunksRef = useRef([])
    const timerRef = useRef(null)
    const streamRef = useRef(null)
    const audioRef = useRef(null)
    const messagesRef = useRef(messages)
    const askedRef = useRef(new Set()) // FAQ ids already answered, so follow-ups stay fresh
    const timersRef = useRef([])
    const langRef = useRef(lang) // pre-written answers use the chat's chosen language
    langRef.current = lang
    // Web Audio nodes for the live waveform. Non-critical — recording still
    // works even if this setup fails. Components read analyserRef.current
    // inside an rAF loop to draw live frequency data.
    const analyserRef = useRef(null)
    const audioCtxRef = useRef(null)

    // Keep ref in sync so async callbacks always see the latest messages
    useEffect(() => {
        messagesRef.current = messages
    }, [messages])

    // Tear down the Web Audio graph. Safe to call multiple times.
    const teardownAnalyser = () => {
        analyserRef.current = null
        if (audioCtxRef.current) {
            try { audioCtxRef.current.close() } catch { /* ignore */ }
            audioCtxRef.current = null
        }
    }

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            clearInterval(timerRef.current)
            streamRef.current?.getTracks().forEach(t => t.stop())
            if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current = null
            }
            teardownAnalyser()
        }
    }, [])

    const startRecording = useCallback(async () => {
        try {
            setErrorMessage('')

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            streamRef.current = stream

            const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
                ? 'audio/webm;codecs=opus'
                : MediaRecorder.isTypeSupported('audio/webm')
                    ? 'audio/webm'
                    : ''

            const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {})
            recorderRef.current = recorder
            chunksRef.current = []

            // Set up Web Audio analyser for the live waveform visualization.
            // Non-critical — if this fails the recording still works.
            try {
                const AC = window.AudioContext || window.webkitAudioContext
                const audioCtx = new AC()
                if (audioCtx.state === 'suspended') {
                    await audioCtx.resume().catch(() => { })
                }
                const source = audioCtx.createMediaStreamSource(stream)
                const analyser = audioCtx.createAnalyser()
                analyser.fftSize = 128
                analyser.smoothingTimeConstant = 0.75
                source.connect(analyser)
                audioCtxRef.current = audioCtx
                analyserRef.current = analyser
            } catch (e) {
                console.warn('[useVoiceRecorder] analyser setup failed:', e)
            }

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data)
            }

            recorder.onstop = () => {
                clearInterval(timerRef.current)
                stream.getTracks().forEach(t => t.stop())
                teardownAnalyser()
                const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
                sendAudio(blob)
            }

            recorder.start(250)
            setStatus('listening')
            setTimer(0)

            let sec = 0
            timerRef.current = setInterval(() => {
                sec++
                setTimer(sec)
                if (sec >= MAX_SECONDS) {
                    recorderRef.current?.stop()
                }
            }, 1000)

        } catch (err) {
            setStatus('error')
            setErrorMessage(
                err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
                    ? 'Please allow microphone access to continue.'
                    : 'Please try again.'
            )
        }
    }, [])

    const stopRecording = useCallback(() => {
        if (recorderRef.current?.state === 'recording') {
            recorderRef.current.stop()
        }
    }, [])

    // Stop any audio managed by the hook and return to idle.
    // Does NOT start a new recording — caller must tap mic again.
    const interruptAudio = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current.currentTime = 0
            audioRef.current = null
        }
        setStatus('idle')
    }, [])

    const later = (fn, ms) => { timersRef.current.push(setTimeout(fn, ms)) }
    useEffect(() => () => timersRef.current.forEach(clearTimeout), [])

    const userMessage = (text) => ({ id: makeId(), role: 'user', text, timestamp: nowTimestamp(), audioUrl: null })

    // Bot replies are revealed word by word (animate), then show follow-up questions.
    const botMessage = (text, faqId = null, extra = {}) => {
        if (faqId) askedRef.current.add(faqId)
        return {
            id: makeId(),
            role: 'bot',
            text,
            timestamp: nowTimestamp(),
            audioUrl: null,
            animate: true,
            followUps: pickFollowUps(faqId, askedRef.current),
            showFollowUps: false,
            ...extra,
        }
    }

    // Answer one of Mahir's pre-written questions instantly (no server needed).
    const answerFromFaq = useCallback((faqId, userText) => {
        const item = faqText(faqId, langRef.current)
        if (!item) return
        setErrorMessage('')
        setMessages(prev => [...prev, userMessage(userText || item.q)])
        setStatus('processing')
        later(() => {
            setMessages(prev => [...prev, botMessage(faqText(faqId, langRef.current).a, faqId)])
            setStatus('idle')
        }, 600 + Math.random() * 400)
    }, [])

    // Called by the widget when a reply has finished typing out.
    const finishTyping = useCallback((id) => {
        setMessages(prev => prev.map(m => (m.id === id ? { ...m, animate: false } : m)))
        later(() => {
            setMessages(prev => prev.map(m => (m.id === id ? { ...m, showFollowUps: true } : m)))
        }, 1200)
    }, [])

    const sendAudio = async (blob) => {
        setStatus('processing')
        try {
            const formData = new FormData()
            formData.append('audio', blob, 'recording.webm')

            // Build conversation history from last 6 messages (read from ref)
            const history = messagesRef.current.slice(-6).map(m => ({
                role: m.role === 'bot' ? 'assistant' : 'user',
                content: m.text,
            }))
            formData.append('history', JSON.stringify(history))

            const res = await fetch(`${API_URL}/voice-query`, {
                method: 'POST',
                body: formData,
            })

            if (!res.ok) {
                const err = await res.json().catch(() => ({}))
                throw new Error(err.detail || 'Server error')
            }

            const data = await res.json()

            const newMsgs = []
            if (data.transcript) {
                newMsgs.push({
                    id: makeId(),
                    role: 'user',
                    text: data.transcript,
                    timestamp: nowTimestamp(),
                    audioUrl: null,
                })
            }
            if (data.response_text) {
                newMsgs.push(botMessage(data.response_text, matchFaq(data.transcript || ''), { audioUrl: data.audio_url || null }))
            }
            setMessages(prev => [...prev, ...newMsgs])
            setAudioUrl(data.audio_url || null)

            // Auto-play only if opted in (VoiceCard = yes, ChatWidget = no)
            if (autoPlay && data.audio_url) {
                setStatus('responding')
                const audio = new Audio(data.audio_url)
                audioRef.current = audio
                audio.onended = () => {
                    audioRef.current = null
                    setStatus('idle')
                }
                audio.play().catch(() => { })
            } else {
                setStatus('idle')
            }

        } catch (err) {
            setStatus('error')
            setErrorMessage(friendlyError(err))
        }
    }

    // Text query: skips STT, hits /text-query endpoint
    const sendTextQuery = useCallback(async (text) => {
        const trimmed = (text || '').trim()
        if (!trimmed) return

        // One of our listed questions: answer instantly.
        const faqId = exactFaq(trimmed)
        if (faqId) {
            answerFromFaq(faqId, trimmed)
            return
        }

        setErrorMessage('')
        setMessages(prev => [...prev, userMessage(trimmed)])
        setStatus('processing')

        try {
            const history = messagesRef.current.slice(-6).map(m => ({
                role: m.role === 'bot' ? 'assistant' : 'user',
                content: m.text,
            }))

            const res = await fetch(`${API_URL}/text-query`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: trimmed, history }),
            })

            if (!res.ok) {
                const err = await res.json().catch(() => ({}))
                throw new Error(err.detail || 'Server error')
            }

            const data = await res.json()
            if (data.response_text) {
                setMessages(prev => [...prev, botMessage(data.response_text, matchFaq(trimmed), { audioUrl: data.audio_url || null })])
            }
            setAudioUrl(data.audio_url || null)
            setStatus('idle')

        } catch (err) {
            // Server unavailable: fall back to the closest pre-written answer.
            const hit = matchFaq(trimmed)
            if (hit) {
                setMessages(prev => [...prev, botMessage(faqText(hit, langRef.current).a, hit)])
                setStatus('idle')
            } else if (err instanceof TypeError) {
                setMessages(prev => [...prev, botMessage((UI[langRef.current] || UI.en).noServer)])
                setStatus('idle')
            } else {
                setStatus('error')
                setErrorMessage(friendlyError(err))
            }
        }
    }, [API_URL, answerFromFaq])

    const reset = useCallback(() => {
        timersRef.current.forEach(clearTimeout)
        timersRef.current = []
        askedRef.current = new Set()
        clearInterval(timerRef.current)
        streamRef.current?.getTracks().forEach(t => t.stop())
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current = null
        }
        teardownAnalyser()
        setStatus('idle')
        setMessages([])
        setTimer(0)
        setAudioUrl(null)
        setErrorMessage('')
    }, [])

    return {
        status,
        messages,
        timer,
        errorMessage,
        audioUrl,
        analyserRef,
        startRecording,
        stopRecording,
        interruptAudio,
        sendTextQuery,
        answerFromFaq,
        finishTyping,
        reset,
    }
}
