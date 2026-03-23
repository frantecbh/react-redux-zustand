import React, { useState, type FormEvent } from 'react'
import { useDispatch } from 'react-redux'
import { add } from '../store'



export const AddTodo = () => {

  const [newTodo, setNewTodo] = useState('')
  const dispath = useDispatch()

  function handleNewTodo(e: FormEvent){
    e.preventDefault()

    dispath(add({
      newTodo
    }))

      setNewTodo('')
  }




  return (
    <form  onSubmit={handleNewTodo}>
      <input type="text" placeholder='Novo to-do' value={newTodo} onChange={e => setNewTodo(e.target.value)} />
      <button type='submit'>Enviar</button>
    </form>
  )
}
