import { useReducer, useState } from 'react'

const stepIncrement = (stepState) => {
  if (stepState.step < 10)
    return { step: stepState.step + 1 }
  return { step: stepState.step}
}

const stepDecrement = (stepState) => {
  if (stepState.step > 1)
    return { step: stepState.step - 1 }
  return { step: stepState.step}
}

const stepReducer = (stepState, stepAction) => {
  switch (stepAction.stepType) {
    case "stepIncrement":
      return stepIncrement(stepState)
    case "stepDecrement":
      return stepDecrement(stepState)
  }
}

const stepCounterIncrement = (stepCounterState, step) => {
  if (stepCounterState.counter < 1000)
    return { counter: stepCounterState.counter + step }
  return { counter: stepCounterState.counter}
}

const stepCounterDecrement = (stepCounterState, step) => {
  if (stepCounterState.counter > 0)
    return { counter: stepCounterState.counter - step }
  return { counter: stepCounterState.counter}
}

const stepCounterReducer = (stepCounterState, stepCounterAction) => {
  switch (stepCounterAction.stepCounterType) {
    case "stepCounterIncrement":
      return stepCounterIncrement(stepCounterState, stepCounterAction.step)
    case "stepCounterDecrement":
      return stepCounterDecrement(stepCounterState, stepCounterAction.step)
    case "stepCounterReset":
      return { counter: 0}
  }
}

function App() {

  const [stepState, stepDispatch] = useReducer(stepReducer, {step: 1})
  const [stepCounterState, stepCounterDispatch] = useReducer(stepCounterReducer, {counter: 0})

  return (
    <>
      <div className='min-h-screen bg-paper flex items-center justify-center font-display'>
        <div className="w-full max-w-sm px-6 py-10 flex flex-col items-center gap-10">

          <div className="w-full flex items-center justify-between">
            <span className="font-mono text-xs text-muted tracking-widest uppercase">v1.0</span>
            <h1 className="font-display font-bold text-sm tracking-widest uppercase text-ink">Counter</h1>
            <span id="session-label" className="font-mono text-xs text-muted tracking-widest">session</span>
          </div>

          <div className="w-full h-px bg-border"></div>

          <div className="flex flex-col items-center gap-2 w-full">
            <div className="relative flex items-center justify-center w-full">
              <span className="absolute left-0 text-border font-mono text-5xl select-none leading-none">[</span>

              <div id="count-wrap" className="flex flex-col items-center">
                <span id="count" className="count-num text-8xl text-ink leading-none tabular-nums transition-all duration-150">
                  {stepCounterState.counter}
                </span>
              </div>

              <span className="absolute right-0 text-border font-mono text-5xl select-none leading-none">]</span>
            </div>

            <p id="status" className="font-mono text-xs text-muted tracking-wide mt-1">neutral</p>
          </div>

          <div className="w-full h-px bg-border"></div>

          <div className="flex items-center gap-5 w-full justify-center">
            <button
              id="dec-btn"
              className="btn-press w-14 h-14 rounded-full border border-border bg-paper text-ink font-display font-bold text-2xl flex items-center justify-center transition-all duration-100 hover:bg-ink hover:text-paper hover:border-ink active:scale-95"
              onClick={()=>stepCounterDispatch({stepCounterType: "stepCounterDecrement", step: stepState.step})}
            >−</button>

            <button
              id="reset-btn"
              className="btn-press w-14 h-14 rounded-full border border-border bg-paper text-muted font-mono text-xs flex items-center justify-center transition-all duration-100 hover:bg-ink hover:text-paper hover:border-ink active:scale-95 tracking-widest uppercase"
              onClick={()=>stepCounterDispatch({stepCounterType: "stepCounterIncrement", step: stepState.step})}
            >+</button>

            <button
              id="reset-btn"
              className="btn-press w-14 h-14 rounded-full border border-border bg-paper text-muted font-mono text-xs flex items-center justify-center transition-all duration-100 hover:bg-ink hover:text-paper hover:border-ink active:scale-95 tracking-widest uppercase"
              onClick={()=>stepCounterDispatch({stepCounterType: "stepCounterReset"})}
            >rst</button>
          </div>


          <div className="flex items-center gap-5 w-full justify-center">

            <button
              id="dec-btn"
              className="btn-press w-14 h-14 border border-border bg-paper text-ink font-display font-bold text-2xl flex items-center justify-center transition-all duration-100 hover:bg-ink hover:text-paper hover:border-ink active:scale-95" onClick={()=>stepDispatch({stepType: "stepDecrement"})}
            >−</button>

            <span className="font-mono text-xs text-muted uppercase tracking-widest">Step <b>{stepState.step}
            </b></span>

            <button
              id="reset-btn"
              className="btn-press w-14 h-14 border border-border bg-paper text-muted font-mono text-xs flex items-center justify-center transition-all duration-100 hover:bg-ink hover:text-paper hover:border-ink active:scale-95 tracking-widest uppercase" onClick={()=>stepDispatch({stepType: "stepIncrement"})}
            >+</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
