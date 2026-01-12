// ShoeContext.tsx
import React, { createContext, useContext, useState } from 'react';
import type { Answer, Shoe } from '../types/interfaces';
import data from '../data/data.json';
import { useNavigate } from 'react-router-dom';

interface ShoeContextType {
    shoes: Shoe[];
    currentQuestionId: number;
    handleAnswerSelection: (answer: Answer) => void;
    resetQuiz: () => void;
    isFinished: boolean;
    isLoading: boolean;
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    handleRestart: () => void;
    handleAnswerClick: (answer: Answer) => void;
    questions?: typeof data.questions;
}

const ShoeContext = createContext<ShoeContextType | undefined>(undefined);

export const ShoeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentQuestionId, setCurrentQuestionId] = useState(0);
    const [shoes, setShoes] = useState<Shoe[]>(data.shoes);
    const [isFinished, setIsFinished] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const questions = data.questions;
    const navigate = useNavigate();

    const handleAnswerSelection = (answer: Answer) => {
        const updatedShoes = shoes.map((shoe) => {
            const increase = answer.ratingIncrease?.[shoe.id] ?? 0;
            return increase === 0 ? shoe : { ...shoe, rating: shoe.rating + increase };
        });

        setShoes(updatedShoes);

        if (answer.nextQuestion === "") {
            setIsLoading(true);

            setTimeout(() => {
                setIsLoading(false);
                setIsFinished(true);
            }, 2000);
        } else {
            setCurrentQuestionId(Number(answer.nextQuestion));
            console.log('Navigating to question index:', answer.nextQuestion);
        }
    };

    const handleAnswerClick = (answer: Answer) => {
        const isLastQuestion = answer.nextQuestion === '' || answer.nextQuestion === null;
        if (isLastQuestion) {
            setIsLoading(true);
        }
        handleAnswerSelection(answer);
        
    };

    const resetQuiz = () => {
        setShoes(data.shoes.map(s => ({ ...s, rating: 0 })));
        setCurrentQuestionId(0);
        setIsFinished(false);
    };

    const handleRestart = () => {
        resetQuiz();
        navigate('/quiz');
    };


    return (
        <ShoeContext.Provider value={{ shoes, currentQuestionId, handleAnswerSelection, resetQuiz, isFinished, isLoading, setIsLoading, handleRestart,handleAnswerClick, questions }}>
            {children}
        </ShoeContext.Provider>
    );
};

export const useShoeContext = () => {
    const context = useContext(ShoeContext);
    if (!context) throw new Error("useShoeContext must be used within ShoeProvider");
    return context;
};
