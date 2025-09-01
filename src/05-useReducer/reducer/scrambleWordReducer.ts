

export interface ScrambleWordState {

    currentWord: string
    scrambledWord: string
    guess: string
    points: number
    errorCounter: number
    maxAllowErrors: number
    skipCounter: number
    isGameOver: boolean
    maxSkips: number,
    words: string[],
    totalWords: number


}
const GAME_WORDS = [
    'REACT',
    'JAVASCRIPT',
    'TYPESCRIPT',
    'HTML',
    'ANGULAR',
    'SOLID',
    'NODE',
    'VUEJS',
    'SVELTE',
    'EXPRESS',
    'MONGODB',
    'POSTGRES',
    'DOCKER',
    'KUBERNETES',
    'WEBPACK',
    'VITE',
    'TAILWIND',
];



// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
    return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
    return word
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
};

export const getInitialState = (): ScrambleWordState => {

    const shuffleWords = shuffleArray([...GAME_WORDS]);

    return {
        currentWord: shuffleWords[0],
        scrambledWord: scrambleWord(shuffleWords[0]),
        guess: '',
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        isGameOver: false,
        maxSkips: 3,
        words: shuffleWords,
        totalWords: shuffleWords.length
    }


}

export type ScrambleWordAction =
    | { type: 'SET_GUESS', payload: string }
    | { type: 'CHECK_ANSWER' }
    | { type: 'SKIP_WORD' }
    | { type: 'PLAY_AGAIN',payload:ScrambleWordState }


export const scrambleWordReducer = (state: ScrambleWordState, action: ScrambleWordAction):ScrambleWordState => {

    switch (action.type) {

        case 'SET_GUESS':
            return {
                ...state,
                guess: action.payload.trim().toUpperCase()
            }


        case 'CHECK_ANSWER': {

            if (state.currentWord === state.guess) {
                const newWords: string[] = state.words.slice(1);


                return {
                    ...state,
                    words:newWords,
                    points:state.points+1,
                    guess:'',
                    currentWord:newWords[0],
                    scrambledWord:scrambleWord(newWords[0]),

                };
            }
            return {
                ...state,
                errorCounter:state.errorCounter+1,
                guess:'',
                isGameOver:state.errorCounter+1>=state.maxAllowErrors?true:false

            }
        }
        case 'SKIP_WORD':{

            if(state.skipCounter>=state.maxSkips){
                alert('');
                return state;
            }
            const updatedWords=state.words.slice(1);
            console.log(updatedWords);
            // alert('');
            return{
                ...state,
                skipCounter:state.skipCounter+1,
                words:updatedWords,
                currentWord:updatedWords[0],
                scrambledWord:scrambleWord(updatedWords[0]),
                guess:''
            }
        }
        case 'PLAY_AGAIN':

            return action.payload
        


        default:
            return state;
    }

}