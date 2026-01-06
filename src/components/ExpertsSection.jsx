import { Mail, TwitterIcon } from 'lucide-react';
import humanImageOne from '../assets/uifaces-human-image (22).jpg';
import humanImageTwo from '../assets/uifaces-human-image (15).jpg';
import humanImageThree from '../assets/uifaces-human-image (46).jpg';
import humanImageFour from '../assets/uifaces-human-image (23).jpg';

function ExpertsSection() {
  return (
    <div className=' flex flex-col items-center w-11/12 gap-2 mt-4 h-[70vh]'>
      <div className='  flex flex-row h-10  items-center gap-2 justify-center w-[20em]'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] text-orange-600 font-bold'>
          Meet The Experts
        </h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className='h-18 flex  flex-col items-center w-11/12 '>
        <h2 className=' font-bold text-2xl'>The Dedicated Profesionals</h2>
        <div className=' flex flex-row  gap-2 items-center justify-center w-11/12 '>
          <h2 className=' font-bold text-2xl '>Behind </h2>
          <h2 className=' font-bold  text-2xl text-orange-600'>Real Homes</h2>
        </div>
      </div>
      <div className=' flex flex-wrap items-center gap-[1%] flex-col w-full h-[65%]'>
        <div className=' w-[24%] relative  items-center flex flex-col h-full'>
          <img
            className=' w-full h-full rounded-[1em]'
            src={humanImageOne}
            alt=''
          />
          <div className=' w-11/12 h-[4em] bg-white rounded-[0.5em] items-center absolute flex flex-row justify-around top-3/4 left-[4%]'>
            <div className=' flex  justify-center flex-col items-center w-3/5'>
              <h2 className=' font-bold'>Renee Strosin</h2>
              <h2 className=' text-gray-600'>Property Developer</h2>
            </div>
            <TwitterIcon className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
            <Mail className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
          </div>
        </div>
        <div className=' w-[24%] relative  items-center flex flex-col h-full'>
          <img
            className=' w-full h-full rounded-[1em]'
            src={humanImageFour}
            alt=''
          />
          <div className=' w-11/12 h-[4em] bg-white rounded-[0.5em] items-center absolute flex flex-row justify-around top-3/4 left-[4%]'>
            <div className=' flex  justify-center flex-col items-center w-3/5'>
              <h2 className=' font-bold'>Zulia Era</h2>
              <h2 className=' text-gray-600'>Leasing Coordinator</h2>
            </div>
            <TwitterIcon className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
            <Mail className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
          </div>
        </div>
        <div className=' w-[24%] relative  items-center flex flex-col h-full'>
          <img
            className=' w-full h-full rounded-[1em]'
            src={humanImageThree}
            alt=''
          />
          <div className=' w-11/12 h-[4em] bg-white rounded-[0.5em] items-center absolute flex flex-row justify-around top-3/4 left-[4%]'>
            <div className=' flex  justify-center flex-col items-center w-3/5'>
              <h2 className=' font-bold'>Bernice Roberts</h2>
              <h2 className=' text-gray-600'>Leasing Consultant</h2>
            </div>
            <TwitterIcon className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
            <Mail className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
          </div>
        </div>
        <div className=' w-[24%] relative  items-center flex flex-col h-full'>
          <img
            className=' w-full h-full rounded-[1em]'
            src={humanImageTwo}
            alt=''
          />
          <div className=' w-11/12 h-[4em] bg-white rounded-[0.5em] items-center absolute flex flex-row justify-around top-3/4 left-[4%]'>
            <div className=' flex  justify-center flex-col items-center w-3/5'>
              <h2 className=' font-bold'>Martha Leffler</h2>
              <h2 className=' text-gray-600'>Real Estate Manager</h2>
            </div>
            <TwitterIcon className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
            <Mail className=' bg-gray-200 rounded-full w-9 h-9 p-2  text-orange-500' />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpertsSection;
