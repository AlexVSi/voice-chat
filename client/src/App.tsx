import { useState } from 'react'
import { getAnswer } from './api/chat.service'
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import message from './../assets/message.png'
import microphoneImg from './../assets/microphone.png'
import arrow from './../assets/arrow.png'
import { Loader } from './components/loader';

function App() {
    const recognition = useSpeechRecognition()
    const [quest, setQeust] = useState<string>('')
    const [answer, setAnswer] = useState<string>('')
    const [loader, setLoader] = useState<boolean>(false)
    const [error, setError] = useState<boolean>(false)
    const [listening, setListening] = useState<boolean>(false)

    const search = async (quest: string) => {
        if (quest === '') {
            setError(true)
            return
        }
        setError(false)
        setAnswer('')
        setLoader(true)
        const responce = await getAnswer({ quest })
        if (responce) {
            setAnswer(responce.answer)
        }
        setLoader(false)
    }

    const startListening = (e: React.FormEvent) => {
        e.preventDefault()
        setListening(true)
        setAnswer('')
        recognition.start()

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            const result = event.results[0][0].transcript
            setQeust(result)
            recognition.stop()
            search(result)
            setListening(false)
        }

        recognition.onerror = (e: any) => {
            console.error('Speech error', e)
        }
    }

    return (
        <>
            <div className='p-25 w-full h-full min-h-min text-white'>
                <div className="mb-10">
                    <div className="w-12 h-12 rounded-xl bg-[#3A6FD8] flex items-center justify-center shadow-lg">
                        <img src={message} alt="" />
                    </div>
                </div>
                <h1 className="text-3xl font-semibold mb-4">Hi there!</h1>

                <h2 className="text-4xl font-semibold leading-tight mb-6">
                    What would you like to know?
                </h2>

                <p className="text-[#B8C7E0] text-lg mb-14">
                    Use one of the most common prompts below <br />
                    or ask your own question
                </p>
                <form action=''>
                    {error && <p className='text-l, text-red-900 py-2'>Enter your request</p>}
                    <div className="relative max-w-xl">
                        <div className="flex items-center rounded-xl border-4 border-[#133E80] px-4 py-3">
                            <button
                                className={`w-12 h-12 rounded-lg flex items-center justify-center transition ${listening ? 'bg-[#4A7FE0] animate-pulse' : 'hover:bg-[#4A7FE0]'}`}
                                onClick={(e) => {
                                startListening(e)
                            }}>
                                <img src={microphoneImg}></img>
                            </button>
                            <input
                                type="text"
                                value={quest}
                                placeholder='Ask whatever you want'
                                onChange={(e) => setQeust(e.target.value)}
                                className='p-3 text-xl flex-1 bg-transparent outline-none text-white placeholder-[#bababa]'
                            />
                            <button onClick={(e) => {
                                e.preventDefault()
                                search(quest)
                            }} className="ml-3 w-12 h-12 rounded-lg bg-[#3A6FD8] flex items-center justify-center hover:bg-[#4A7FE0] transition">
                                <img src={arrow} alt="" />
                            </button>
                        </div>
                    </div>
                </form>
                {loader && <Loader />}
                <div className='pt-12 text-[#F5F7FA] leading-relaxed text-base space-y-3'>{answer}</div>
            </div>
        </>
    )
}

export default App
