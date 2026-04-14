import React from 'react'
import img from "../../assets/Group 42.png"
import { Grip, MapPin, Phone, Search, ShoppingCart } from 'lucide-react'
import Button from '../Button/Button'

export default function Header() {
  return (
 <>
<header className='lg:max-w-350   m-auto w-[90%] mt-7 '>
   <div className='flex items-center justify-between '>
<div className='flex items-center lg:gap-10 gap-4'>

       <img className='lg:w-[] w-[40%]' src={img} alt="" />
       <h1 className='lg:text-[18px] text-[12px] font-normal text-[#707070]'>От завода без посредников</h1>
</div>
<div className='lg:flex items-center gap-15 hidden'>
<h1 className='text-[18px] font-normal text-[#0A61DE]'>Доставка</h1>
<h1 className='text-[18px] font-normal text-[#0A61DE]'>Оплата</h1>
<h1 className='text-[18px] font-normal text-[#0A61DE]'>Контакты</h1>
<div className='flex items-center gap-1'>
<Phone size={"20px"} color='#0A61DE' fill='#0A61DE' />
<h1 className='text-[25px] font-bold text-[#1E2126]'>8-800-550-01-09</h1>
</div>
<ShoppingCart size={"28px"} color='#0A61DE' fill='#0A61DE' />
</div>
<Phone className='lg:hidden block' size={"20px"} color='#0A61DE' fill='#0A61DE' />
   </div>
</header> 

<nav className='lg:max-w-350   m-auto w-[90%] lg:mt-10 mt-7 flex items-center justify-between '>
<Button text="Каталог" style={"w-[200px] h-[50px] bg-[#167FFE] lg:flex items-center justify-center gap-3 text-white text-[16px] font-normal cursor-pointer hidden"}>
    <Grip color='white' size={"20px"}/>
</Button>
<div className='flex items-center m-auto'>
<input className=' w-75 lg:w-165  p-3 border border-[#C7C7C7] outline-none ' type="text"placeholder='Поиск' />
<Button style={"w-[50px] h-[50px] bg-[#167FFE] flex items-center justify-center"}>
    <Search color='white'/>
</Button>
</div>

<div className='lg:flex hidden gap-1'>
<MapPin color='#0A61DE'  />
<h1 className='text-[18px] font-normal text-[#1E2126]'>Иркутск</h1>
</div>
</nav>

 </>
  )
}
