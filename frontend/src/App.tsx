import './App.css'
import { Input } from "@/components/ui/input"
import { useState } from 'react'
function App() {
  const [img, setImg] = useState<File|null>(null);

  const handleFileChange= (e:React.ChangeEvent<HTMLInputElement>) => {
    let i=e.target.files?.[0]
    if(i){
      setImg(i);
    }
  }

  const send = async () => {
    if(img==null){
      return;
    }
    const fd = new FormData();
    fd.append("img",img);

    await fetch("/upload",{
      body:fd,
      method:"POST"
    })
  }

  return (
    <>
      <Input id="picture" type="file" accept="Image/*" onChange={handleFileChange}></Input>
      <button onClick={send}>faaaaaahhhhhhhhh</button>
    </>
  )
}

export default App
