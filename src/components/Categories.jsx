import { Building2Icon, LandPlot } from 'lucide-react';
import bussinessIcon from '../assets/ic_business_description.png';

function Categories() {
  return (
    <div className='  mt-4 mb-10 flex flex-col items-center h-[40vh] gap-4 w-11/12'>
      <div className='  flex flex-row h-16 items-center justify-around w-1/4'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-2xl'>Categories</h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <h2 className=' font-bold flex flex-col items-center text-[large]'>
        Explore Property
        <p>Categories Tailored To You</p>
      </h2>
      <div className=' w-11/12 flex flex-row items-end  h-3/5 justify-around'>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <Building2Icon className=' -mt-6 w-[30%] h-10 bg-gray-200 rounded-[50%] border-[0.3em] border-white' />
          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>PenthHouse</h2>
            <p className=' text-[smaller]'>06 Property</p>
          </div>
        </div>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <LandPlot className=' -mt-6 w-[30%] h-10 bg-gray-200 rounded-[50%] border-[0.3em] border-white' />
          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>Land</h2>
            <p className=' text-[smaller]'>02 Property</p>
          </div>
        </div>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <img
            src={bussinessIcon}
            className=' -mt-6 bg-gray-200 rounded-[50%] border-[0.3em] border-white'
            alt=''
          />

          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>TownHouse</h2>
            <p className=' text-[smaller]'>04 Property</p>
          </div>
        </div>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <img
            src={bussinessIcon}
            className=' -mt-6 bg-gray-200 rounded-[50%] border-[0.3em] border-white'
            alt=''
          />
          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>House</h2>
            <p className=' text-[smaller]'>03 Property</p>
          </div>
        </div>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <img
            src={bussinessIcon}
            className=' -mt-6 bg-gray-200 rounded-[50%] border-[0.3em] border-white'
            alt=''
          />
          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>Cottage</h2>
            <p className=' text-[smaller]'>11 Property</p>
          </div>
        </div>
        <div className='flex flex-col bg-gray-300 w-[16%] rounded-[0.5em] h-[90%]  items-center justify-around'>
          <img
            src={bussinessIcon}
            className=' -mt-6 bg-gray-200 rounded-[50%] border-[0.3em] border-white'
            alt=''
          />
          <div className=' flex flex-col items-center justify-center gap-0.5'>
            <h2 className=' font-bold text-[smaller]'>Kawasaki</h2>
            <p className=' text-[smaller]'>14 Property</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
