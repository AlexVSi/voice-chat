export const useSpeechRecognition = () => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition

    const recognition = new SpeechRecognition()

    recognition.lang = 'ru-RU'
    recognition.continuous = false
    recognition.interimResults = false

    return recognition
}
