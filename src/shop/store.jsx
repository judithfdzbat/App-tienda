import React from 'react'

const StoreContext = React.createContext(null)

const initial = (() => {
  const raw = localStorage.getItem('cart')
  return { cart: raw ? JSON.parse(raw) : {} } // { [id]: qty }
})()

function reducer(state, action){
  switch(action.type){
    case 'add': {
      const qty = (state.cart[action.id] || 0) + 1
      const cart = { ...state.cart, [action.id]: qty }
      localStorage.setItem('cart', JSON.stringify(cart))
      return { ...state, cart }
    }
    case 'remove': {
      const next = { ...state.cart }
      if(next[action.id]){
        next[action.id] -= 1
        if(next[action.id] <= 0) delete next[action.id]
      }
      localStorage.setItem('cart', JSON.stringify(next))
      return { ...state, cart: next }
    }
    case 'clear': {
      localStorage.setItem('cart', JSON.stringify({}))
      return { ...state, cart: {} }
    }
    default: return state
  }
}

export function StoreProvider({ children }){
  const [state, dispatch] = React.useReducer(reducer, initial)
  const value = React.useMemo(() => ({ state, dispatch }), [state])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(){
  const ctx = React.useContext(StoreContext)
  if(!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function cartCount(cart){
  return Object.values(cart).reduce((a,b)=>a+b,0)
}
