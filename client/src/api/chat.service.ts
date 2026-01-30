import axios from "axios"

interface IQuest {
    quest: string
}

interface IAnswer {
    answer: string
}

const url = import.meta.env.VITE_API_URL

export const getAnswer = async (body: IQuest): Promise<IAnswer | undefined> => {
    try {
        const responce = await axios.post<{ answer: string }>(`${url}/ai/ask`, body)
        return responce.data
    } catch (e) {
        console.log(e);
    }
}
