import React, { useState } from 'react'

type Props = { 
  saveTodo: (e: React.FormEvent, formData: ITodo | any) => void 
}

const AddTodo: React.FC<Props> = ({ saveTodo }) => {
  const [formData, setFormData] = useState<ITodo | {}>()

  const handleForm = (e: React.FormEvent<HTMLInputElement>): void => {
    setFormData({
      ...formData,
      [e.currentTarget.id]: e.currentTarget.value,
    })
  }

  return (
    <form className='Form' onSubmit={(e) => {console.log("On Submit ", JSON.stringify(formData)); saveTodo(e, formData)}}>
      <div>
        <div>
          <label htmlFor='name'>Name</label>
          <input onChange={(e) => {console.log("On Name Change ", JSON.stringify(formData)); handleForm(e)}} type='text' id='name' />
        </div>
        <div>
          <label htmlFor='description'>Description</label>
          <input onChange={(e) => {console.log("On Description Change ", JSON.stringify(formData)); handleForm(e)}} type='text' id='description' />
        </div>
      </div>
      <button disabled={formData === undefined ? true: false} >Add Todo</button>
    </form>
  )
}

export default AddTodo