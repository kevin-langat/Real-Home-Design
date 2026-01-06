import { Handshake, HousePlus, ReceiptIcon } from 'lucide-react';
import homeImage from '../assets/ic_business_description.png';

function WhatWeDo() {
  return (
    <div className=' mb-9 w-full h-[60vh] items-center bg-gray-50 gap-2 flex flex-col'>
      <div className='  flex flex-row h-16 items-center justify-around w-1/4'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-2xl'>What We Do</h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className=' w-1/2 flex flex-col items-center'>
        <h2 className=' font-bold text-[x-large]'>Empower You Through</h2>
        <div className=' flex flex-row gap-3'>
          <h2 className=' font-bold text-[x-large]'>Real Estate </h2>
          <h2 className=' font-bold text-[x-large] text-orange-600'>
            Solutions
          </h2>
        </div>
      </div>
      <div className=' w-11/12 flex  flex-row gap-2 items-center h-3/4'>
        <div className=' bg-gray-50 border border-gray-300 rounded-2xl  px-5 w-1/3 flex flex-col gap-1 items-center h-11/12 '>
          <div className=' flex flex-row w-11/12 items-center justify-between'>
            <HousePlus />
            <h2 className=' opacity-60 font-bold text-4xl'>01</h2>
          </div>
          <h2 className=' font-bold'>Find Your Dream Home</h2>
          <h2 className=' text-[0.9em]'>
            We help you discover your perfect home that aligns with your
            lifestyle and goals.From Apartments to spacious family homes, our
            listing are curated to match what matters the most to you.
          </h2>
          <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[80%] text-black rounded-[1em] h-[2em]'>
            Find A Home
          </button>
        </div>
        <div className=' bg-gray-50 border border-gray-300 rounded-2xl  px-5 w-1/3 flex flex-col gap-1 items-center h-11/12 '>
          <div className=' flex flex-row w-11/12 items-center justify-between'>
            <Handshake />
            <h2 className=' opacity-60 font-bold text-4xl'>02</h2>
          </div>
          <h2 className=' font-bold'>Build Wealth With Ease</h2>
          <h2 className=' text-[0.9em]'>
            Real estate is one of the most powerful ways to grow your assets.We
            offer expert guidance to help you make smart property investments
            that build value over time - without stress or confusion
          </h2>
          <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[80%] text-black rounded-[1em] h-[2em]'>
            Sell A Home
          </button>
        </div>
        <div className=' bg-gray-50 border border-gray-300 rounded-2xl  px-5 w-1/3 flex flex-col gap-2 items-center h-11/12 '>
          <div className=' flex flex-row w-11/12 items-center justify-between'>
            <ReceiptIcon />
            <h2 className=' opacity-60 font-bold text-4xl'>03</h2>
          </div>
          <h2 className=' font-bold'>Rent, Love, Live</h2>
          <h2 className=' text-[0.9em]'>
            Our rental options give you flexiblity you need, with the comfort
            and care of the place you can truly call home. Enjoy well managed
            properties that suit your style and simplify life
          </h2>
          <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[80%] text-black rounded-[1em] h-[2em]'>
            Rent A Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default WhatWeDo;
