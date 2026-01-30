import { Request, Response } from "express"
import { ai } from "./lib/gemini"

export const askGpt = async (req: Request<{ quest: string }>, res: Response) => {
    try {
        const promptAi = req.body.quest
        const result = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: promptAi,
        });

        if (!result) {
            throw Error('Ошибка сервера')
        }

        res.json({
            answer: result.text
        })
    } catch (e) {
        console.log(e);
    }
}
