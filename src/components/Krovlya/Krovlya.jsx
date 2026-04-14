import React from 'react'
import image from "../../assets/Group 73.png"
import img from "../../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (10).png"
import Button from '../Button/Button'
import { ShoppingCart } from 'lucide-react'
import img2 from "../../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (11).png"
import img3 from "../../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (12).png"
import img4 from "../../assets/0b3d8cb55d0a04b48fdb63f6e48021bf-1000x1000 1 (13).png"

let krov = [
    {
        id:"1",
        img:img,
        name:"Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3",
        price:"2 491"
    },
    {
        id:"2",
        img:img2,
        name:"Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3",
        price:"3 200"
    },
    {
        id:"3",
        img:img3,
        name:"Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3",
        price:"1 345"
    },
    {
        id:"4",
        img:img4,
        name:"Пеноплекс Кофморт 1185х585х20мм 20 плит, 13.86м2, 0.278м3",
        price:"2 600"
    }
]

export default function Krovlya() {
  return (
    <>
{krov.map((user)=>
(
    <div key={user.id} className='w-80 shadow-[0px_0px_30px_0px_rgba(0,0,0,0.1)] '>
<img className='h-60 w-80' src={user.img} alt="" />
<img className='block m-auto mt-7' src={image} alt="" />
<div className='w-70 m-auto mt-7 '>
<h1 className='text-[16px] font-normal text-center'>{user.name}</h1>
<h1 className='text-center text-[30px] font-black text-[#1D6BDD] mt-3'>{user.price} ₽/шт.</h1>
<div className='w-70 lg:ml-2 ml-3 flex mt-5 items-center gap-5 '>
<Button text="-" style={"w-[50px] h-[50px] border border-[#C7C7C7] text-[32px] font-black text-center"}/>
<Button text="1" style={"w-[50px] h-[50px] border border-[#C7C7C7] text-[20px] font-normal text-center text-[#707070]"}/>
<Button text="+" style={"w-[50px] h-[50px] border border-[#C7C7C7] text-[32px] font-black text-center"}/>
<Button style={"w-[50px] h-[50px] bg-[#1D6BDD] flex items-center justify-center hover:bg-[#10498D] cursor-pointer"}>
    <ShoppingCart size={"28px"} color='white'/>
</Button>
</div>
</div>
    </div>
))}
  </>
  )
}




