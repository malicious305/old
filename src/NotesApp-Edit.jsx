import React, { useEffect, useState } from 'react'

const App = () => {
  //notes app - name and desc - edit
  const [notes , setNotes] = useState(() =>{
        const savedNotes = localStorage.getItem('notes');
        return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [error,setError] = useState(null);
  const [editingIndex,setEditingIndex] = useState(null);

  useEffect(() =>{
      localStorage.setItem('notes', JSON.stringify(notes));
  },[notes]);

  const handleSubmit = (e) => {
  e.preventDefault(); // sprečava refresh forme

  if(title !== '' && description !== ''){
    if(editingIndex !== null){
      // 1️⃣ Menjamo postojeću belešku
      const updatedNotes = [...notes];      // kopiramo niz
      updatedNotes[editingIndex] = { title, description }; // menjamo jedan element
      setNotes(updatedNotes);               // update state
      setEditingIndex(null);                // izlazimo iz edit moda
    } else {
      // 2️⃣ Dodajemo novu belešku
      const newNote = { title, description };
      setNotes(prevNotes => [...prevNotes, newNote]);
    }

    // resetujemo formu
    setTitle("");
    setDescription("");
    setError(null);
  } else {
    setError({ message: "No notes" });
  }
};


  const removeNote = (noteId) =>{
      setNotes(prevNote => prevNote.filter((_,i) => i !== noteId));
  } 

  const editNote = (index) => {
  const note = notes[index]; // uzimamo belešku po indexu
  setTitle(note.title);      // popunjavamo input polja
  setDescription(note.description);
  setEditingIndex(index);    // zapamti koji index editujemo
};


  return (
    <div className='w-full font-mono h-screen flex flex-col items-center justify-center'>
          <h1 className='py-4 text-2xl'>Notes app</h1>
          <form className='border rounded-md p-4 flex flex-col items-center justify-center' onSubmit={handleSubmit}>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Enter title' className='border w-[400px] p-2 my-4 rounded-md cursor-pointer outline-0'/>
                <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)}  placeholder='Enter description' className='border w-[400px] rounded-md p-2 cursor-pointer outline-0'></textarea>
                <button className='border rounded-md my-2 p-4 cursor-pointer' type='submit'>Add</button>
                {error && <p className='py-4 text-red-600'>{error.message}</p>}
          </form>
          {
              notes.length > 0 ? (
                <ul className='my-4'>
                    {notes.map((note,id) => <li className='p-4 my-2 border rounded-md max-w-[400px] cursor-pointer' key={id}>
                        <h1 className='py-2 text-xl'>Title: {note.title}</h1>
                        <p className='leading-relaxed w-full overflow-scroll py-2'>Description: <br/>{note.description}</p>
                        <button className='p-2 rounded-md my-2 cursor-pointer bg-red-500 text-white font-bold' onClick={() => removeNote(id)}>Remove</button>
                        <button className='p-2 rounded-md my-2 cursor-pointer bg-blue-500 text-white font-bold mr-2' onClick={() => editNote(id)}>Edit</button>
                    </li>)}
                </ul>
              ) : (
                <p>No notes</p>
              )
          }
    </div>
  )
}

export default App