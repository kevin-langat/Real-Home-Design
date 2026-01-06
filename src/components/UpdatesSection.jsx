import houseOneImage from '../assets/img177.jpeg';
import houseTwoImage from '../assets/img239.jpeg';
import houseThreeImage from '../assets/img274.jpeg';
function UpdatesSection() {
  return (
    <div className=' flex flex-col items-center w-11/12 h-[70vh] '>
      <div className='  flex flex-row h-10  items-center gap-2 justify-center w-[25em]'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] text-orange-600 font-bold'>
          Insights & Updates
        </h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className='h-18 flex  flex-col items-center w-11/12 '>
        <h2 className=' font-bold text-2xl'>Explore The Latest In Real</h2>
        <div className=' flex flex-row  gap-2 items-center justify-center w-11/12 '>
          <h2 className=' font-bold text-2xl '>Estate </h2>
          <h2 className=' font-bold  text-2xl text-orange-600'>Trends.</h2>
        </div>
      </div>
      <div className=' w-11/12 h-3/4 justify-around  flex flex-row items-center '>
        <div className=' gap-0.5 w-[31%] h-full bg-white rounded-[1em] shadow shadow-gray-500 flex flex-col'>
          <img
            className=' h-[65%] w-full rounded-t-[1em]'
            src={houseOneImage}
            alt=''
          />
          <h2 className=' ml-2 w/3/4 font-bold'>
            Tips For First-Time Home Buyers.
          </h2>
          <h2 className='h-12 overflow-hidden  ml-2 w-11/12 text-gray-500 text-sm'>
            Learn the essentials steps to buying your first home with
            confidence.
          </h2>
          <button className=' ml-2 font-bold text-[medium] flex flex-row items-center gap-2 justify-center bg-orange-600 w-1/2 text-white rounded-[0.3em] px-2 h-[10%]'>
            Read More
          </button>
        </div>
        <div className=' gap-0.5 w-[31%] h-full bg-white rounded-[1em] shadow shadow-gray-500 flex flex-col'>
          <img
            className=' h-[65%] w-full rounded-t-[1em]'
            src={houseTwoImage}
            alt=''
          />
          <h2 className=' ml-2 w/3/4 font-bold'>
            Increase Property Value Before Selling
          </h2>
          <h2 className=' h-12 overflow-hidden  ml-2 w-11/12 text-gray-500 text-sm'>
            Simple upgrades and smart improvements to boost your home's market
            appeal
          </h2>
          <button className=' ml-2 font-bold text-[medium] flex flex-row items-center gap-2 justify-center bg-orange-600 w-1/2 text-white rounded-[0.3em] px-2 h-[10%]'>
            Read More
          </button>
        </div>
        <div className=' gap-0.5 w-[31%] h-full bg-white rounded-[1em] shadow shadow-gray-500 flex flex-col'>
          <img
            className=' h-[65%] w-full rounded-t-[1em]'
            src={houseThreeImage}
            alt=''
          />
          <h2 className=' ml-2 w/3/4 font-bold'>Rental or Buying?</h2>
          <h2 className=' h-12 overflow-hidden ml-2 w-11/12 text-gray-500 text-sm'>
            Weigh the pros and cons to make an informed decison for your
            lifestyle and budget.
          </h2>
          <button className=' ml-2 font-bold text-[medium] flex flex-row items-center gap-2 justify-center bg-orange-600 w-1/2 text-white rounded-[0.3em] px-2 h-[10%]'>
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdatesSection;
