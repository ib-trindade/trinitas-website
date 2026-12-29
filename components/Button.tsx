import { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color: 'white' | 'black'
}

const colorClassNames = {
  white: 'bg-white text-black border-black drop-shadow-[4px_4px_0_rgba(32,32,32,1)] lg:drop-shadow-none lg:hover:drop-shadow-[4px_4px_0_rgba(32,32,32,1)]',
  black: 'bg-black text-white border-white drop-shadow-[4px_4px_0_rgba(255,255,255,1)] lg:drop-shadow-none lg:hover:drop-shadow-[4px_4px_0_rgba(255,255,255,1)]'
}

const disclaimerColorClassNames = {
  white: 'bg-black text-white',
  black: 'bg-white text-black'
}

export function Button({ color, ...props }: ButtonProps) {
  return (
    <button {...props} className={`${colorClassNames[color]} relative flex -translate-1 items-center justify-center rounded-xl border-[3px] px-10 py-3 text-xl active:translate-0 active:drop-shadow-none lg:translate-0 lg:text-2xl lg:hover:-translate-1 lg:active:translate-0 lg:active:drop-shadow-none`}>
      {props.children}
    </button>
  )
}
