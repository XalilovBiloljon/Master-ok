import React from 'react'
import bac from "../../assets/tour-1 1.png"
import taxta from "../../assets/йййй 1.png"
import Button from '../Button/Button'
import Teplozit from '../Teplozolit/Teplozit'
import Block from '../Block/Block'
import Moteryal from '../Moteryal/Moteryal'
import Krovlya from '../Krovlya/Krovlya'
import logo from "../../assets/Group 43.png"
import socal from "../../assets/Group 7 (1).png"
import { Clock, Factory, MapPin, Phone } from 'lucide-react'

export default function Content() {
  return (
    <>

    <div className="bg-cover bg-center h-150 w-full mt-2 flex items-center justify-center " style={{backgroundImage: `linear-gradient(to bottom, rgba(30, 33, 38, 0.7), rgba(30, 33, 38, 0.7)), url(${bac})` }}>
<div className='lg:max-w-337.5   m-auto w-[90%] lg:flex lg:flex-row flex flex-col lg:justify-between lg:items-center gap-10'>
<div>
<h1 className='lg:text-[50px] text-[30px] font-normal text-white'>Новинка в России</h1>
<h1 className='lg:text-[30px] text-white lg:w-85 mt-4 text-[16px] '>Север - теплоизоляция для сурового климата</h1>
<h1 className='text-white lg:text-[40px] text-[20px]  mt-5 font-black lg:block hidden '>от <span className='text-[40px] lg:text-[60px]'>850 ₽</span > за <span className='text-[40px] lg:text-[60px]'>3м2</span></h1>
<Button text="Подробнее" style={"lg:block hidden mt-11 w-[250px] h-[50px] bg-[#287FE8] text-[18px] text-white "}/>
</div>
<img className='lg:w-[50%]' src={taxta} alt="" />
<h1 className='text-white lg:text-[40px] text-[20px]  mt-5 font-black lg:hidden text-center '>от <span className='text-[40px] lg:text-[60px]'>850 ₽</span > за <span className='text-[40px] lg:text-[60px]'>3м2</span></h1>
<Button text="Подробнее" style={"lg:hidden w-[350px] h-[45px] bg-[#287FE8] text-white text-[16px] font-normal "}/>
</div>
    </div>


    <main className='lg:max-w-337.5   m-auto w-[90%] mt-10'>
<div className='flex items-center justify-between mt-10 lg:mt-23 '>
<h1 className='lg:text-[50px] text-[25px] text-[#1E2126] '>Теплоизоляция</h1>
<Button text="Смотреть все" style={"lg:block hidden mt-11 w-[250px] h-[50px] bg-[#287FE8] text-[18px] text-white "}/>
</div>

<div className='flex items-center mt-15 lg:justify-between gap-9 overflow-auto '>
<Teplozit/>
</div>
<Button text="Смотреть все" style={"lg:hidden w-[350px] h-[45px] bg-[#287FE8] text-white text-[16px] font-normal mt-12 "}/>


<div className='flex items-center justify-between mt-20 lg:mt-70 '>
<h1 className='lg:text-[50px] text-[25px] text-[#1E2126] '>Строительные блоки</h1>
<Button text="Смотреть все" style={"lg:block hidden mt-11 w-[250px] h-[50px] bg-[#287FE8] text-[18px] text-white "}/>
</div>

<div className='flex items-center mt-15 lg:justify-between gap-9 overflow-auto '>
<Block/>
</div>
<Button text="Смотреть все" style={"lg:hidden w-[350px] h-[45px] bg-[#287FE8] text-white text-[16px] font-normal mt-12 "}/>


<div className='flex items-center justify-between mt-20 lg:mt-70 '>
<h1 className='lg:text-[50px] text-[25px] text-[#1E2126] '>Листовые материалы</h1>
<Button text="Смотреть все" style={"lg:block hidden mt-11 w-[250px] h-[50px] bg-[#287FE8] text-[18px] text-white "}/>
</div>

<div className='flex items-center mt-15 lg:justify-between gap-9 overflow-auto '>
<Moteryal/>
</div>
<Button text="Смотреть все" style={"lg:hidden w-[350px] h-[45px] bg-[#287FE8] text-white text-[16px] font-normal mt-12 "}/>


<div className='flex items-center justify-between mt-20 lg:mt-70 '>
<h1 className='lg:text-[50px] text-[25px] text-[#1E2126] '>Кровля и водосток</h1>
<Button text="Смотреть все" style={"lg:block hidden mt-11 w-[250px] h-[50px] bg-[#287FE8] text-[18px] text-white "}/>
</div>

<div className='flex items-center mt-15 lg:justify-between gap-9 overflow-auto '>
<Krovlya/>
</div>
<Button text="Смотреть все" style={"lg:hidden w-[350px] h-[45px] bg-[#287FE8] text-white text-[16px] font-normal mt-12 "}/>

<Button text="Показать еще" style={"lg:w-[250px] lg:h-[50px] w-[350px] h-[45px] mt-25 bg-[#167FFE] block m-auto lg:mt-50 text-[18px] text-white  "}/>

</main>

<footer className='bg-[#1E2126] mt-20'>
<div className='lg:max-w-337.5   m-auto w-[90%] lg:flex lg:flex-row flex flex-col lg:justify-between lg:items-start gap-20 lg:pt-30 pt-15 pb-15'>
<div>
<img src={logo} alt="" />
<h1 className='text-[25px] lg:mt-15 mt-2 text-white font-normal'>8-800-550-01-09</h1>
<h1 className='text-[20px] lg:mt-2 text-[#C7C7C7] font-normal'>postav.irk@mail.ru</h1>
<img className='mt-5' src={socal} alt="" />
<h1 className='text-[20px] lg:mt-7 mt-4 text-[#707070] font-normal'>© 2023 все права защищены</h1>
</div>

<div>
    <h1 className='text-[20px] font-medium text-white '>Информация</h1>
    <h1 className='text-[20px] font-normal text-[#C7C7C7] lg:mt-15 mt-5'>Оплата</h1>
    <h1 className='text-[20px] font-normal text-[#C7C7C7]  mt-5'>Доставка</h1>
    <h1 className='text-[20px] font-normal text-[#C7C7C7]  mt-5'>Политика обработки персональных данных</h1>
    <h1 className='text-[20px] font-normal text-[#C7C7C7]  mt-5'>Согласие на обработку персональных данных</h1>

</div>

<div>
    <h1 className='text-[20px] font-medium text-white '>Центральный офис и склад</h1>
    <div className='flex items-center lg:gap-2 gap-3 lg:mt-15 mt-5'>
<MapPin size={"20px"} color='#287FE8'/>
<h1 className='lg:text-[20px] text-[14px]  font-normal text-[#C7C7C7]'>г. Иркутск ул. Ракитная стр 4 корп 11</h1>
    </div>
    <div className='flex items-center lg:gap-2 gap-3  mt-5'>
<Phone size={"20px"} color='#287FE8'/>
<h1 className='lg:text-[20px] text-[14px]  font-normal text-[#C7C7C7]'>8-800-550-01-09</h1>
    </div>
    <div className='flex items-center lg:gap-2 gap-3  mt-5'>
<Clock size={"20px"} color='#287FE8'/>
<h1 className='lg:text-[18px] text-[14px]  font-normal text-[#C7C7C7]'>Режим работы: Пн-Пт с 9:00 до 18:00, Сб с 9:00 до 14:00</h1>
    </div>
    <div className='flex items-center lg:gap-2 gap-3  mt-5'>
<Factory size={"20px"} color='#287FE8'/>
<h1 className='lg:text-[20px] text-[14px]  font-normal text-[#C7C7C7]'>Региональные склады</h1>
    </div>

</div>

</div>
</footer>
    
    </>
  )
}


// г. Иркутск ул. Ракитная стр 4 корп 11

// 8-800-550-01-09

// Режим работы: Пн-Пт с 9:00 до 18:00, Сб с 9:00 до 14:00

// Региональные склады