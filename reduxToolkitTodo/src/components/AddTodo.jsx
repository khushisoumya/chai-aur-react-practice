import React, {useState} from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from '../features/todo/todoSlice' 

function AddTodo() {

    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }

  return (
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12">
      <input
        type="text"
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo

/*main nahi matlab hopeful hone ka koi fayda nahi, agar termination mere raaste hai toh aayega hi, ab uske liye plan offloading tha sight me, khair apart from that i got flashbacks from my hackathon, im the dead weight again and i just know that im under huge pressure to just know and work through everything . im lagging on everything. and i mean this feeling was something i got back in the sih. oh god. i mean. i must be having a problem that everyone hated me back there. and i know wht it was . they said and i also didnt wasnt able to contribute or work too much. so bas wahi. toh neha says ki mera do faults hai ki mujhe color combinations nahi aate aur main 1 ghante se zyada time laga deti hu. khair anyways mere skillset abhi tak flourish bhi toh nahi kiye hai. i just got ju,pscared by my imagination what if shubhlochan walked right in through the office door but that would never happen also main isse darr rahi hu? waha mummy unnlogo ke saamne se saath me ek hi train se aayi hai. kitna darkpok hu behenchod just stop khusi and like fuck man grow a fucking spine. always becoming a fucking crybaby for fuck sake.*/