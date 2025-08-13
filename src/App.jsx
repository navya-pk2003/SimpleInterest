import { useState } from 'react'
import './App.css'
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';



function App() {
  const [amount, setAmount] = useState("")
  const [rate, setRate] = useState("")
  const [year, setYear] = useState("")
  const [Intrest, setIntrest] = useState(0)
  const[isinavalidamount,setinavalidamount]=useState(false)
  const[isinavalidrate,setinavalidrate]=useState(false)
  const[isinavalidyear,setinavalidyear]=useState(false)
  console.log(amount,rate,year);
  
  const validRegExp=/^[0-9]*.?[0-9]+$/

  const validinput=(e)=>{
    const value=e.target.value 
    const name=e.target.name 
    if(name=="pamount"){
      setAmount(value)
    }
    else if(name=="interestrate"){
      setRate(value)
    }
    else{
      setYear(value)
    }
    

    if(validRegExp.test(value) || value==""){
      if(name=="pamount"){
        setinavalidamount(false)
      }
      else if(name=='interestrate'){
        setinavalidrate(false)

      }
      else{
        setinavalidyear(false)
      }
    }
    else{
        if(name=="pamount"){
        setinavalidamount(true)
      }
          else if(name=='interestrate'){
        setinavalidrate(true)

      }
       else{
        setinavalidyear(true)
      }

      
    }
  }

  const handleCalculator=()=>{
     if(amount&& rate &&year){
          setIntrest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)

     }else{
      alert("please fill the form completely")
     }
  }

   const handleReset=()=>{
    setAmount("")
    setYear("")
    setRate("")
    setIntrest(0)
    setinavalidamount(false)
    setinavalidrate(false)
    setinavalidyear(false)

   }

  return (
    <>
    <div className='main bg-dark d-flex align-items-center justify-content-center flex-column'>
      <div className=' head p-5 m-5 '>
        <h1>Simple Intrest Calculator</h1>
        <h5>Calculate Your Simple Intrest Easily</h5>
        <div className='head2 text-center p-3'>
          <h1><i class="fa-solid fa-indian-rupee-sign"></i>{Intrest}</h1>
          <h2>Total Simple Intrest</h2>


        </div>
        <div>
        <form>
          {/* from material ul */}
          <TextField  value={amount}name='pamount' className='w-100 mt-3' id="outlined-basic" label="Amount" variant="outlined" onChange={(e)=>validinput(e)} />
          {
            isinavalidamount &&
            <p className='text-danger'>Invalid Amount</p>

          }
          <TextField value={rate} name='interestrate' className='w-100 mt-3' id="outlined-basic" label="Intrest Rate" variant="outlined" onChange={(e)=>validinput(e)}  />
            {
            isinavalidrate &&
            <p className='text-danger'>Invalid Rate</p>

          }
          <TextField  value={year}name='year' className='w-100 mt-3' id="outlined-basic" label="Year" variant="outlined" onChange={(e)=>validinput(e)}  />
            {
            isinavalidyear &&
            <p className='text-danger'>Invalid Year</p>

          }
          <Stack direction="row" spacing={2}>
            <Button onClick={handleCalculator} className='w-50 mt-3'style={{backgroundColor:"black"}} variant="contained">Calculate</Button>
            <Button onClick={handleReset} className='w-50 mt-3' variant="outlined">Reset</Button>
          </Stack>
        </form>

      </div>

    </div>
    </div>
    </>

  )
}

export default App
