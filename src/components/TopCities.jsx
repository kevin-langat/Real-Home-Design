import { ArrowLeftCircle, ArrowRightCircleIcon } from 'lucide-react';
import cityImageOne from '../assets/paris.jpg';
import cityimageTwo from '../assets/shanghai2.jpg';
import cityImageThree from '../assets/phuket2.jpg';
import cityImageFour from '../assets/dubai.jpg';
import cityImageFive from '../assets/phuket2.jpg';
import { useEffect, useState } from 'react';
function TopCities() {
  const [scrollMargin, setScrollMargin] = useState(0);

  function handleScroll(side) {
    if (side === 'plus') {
      if (scrollMargin === -65) {
        setScrollMargin(0);
      } else {
        setScrollMargin(scrollMargin - 13);
      }
    } else {
      if (scrollMargin !== 0) {
        setScrollMargin(scrollMargin + 13);
      }
    }
  }
  console.log(scrollMargin);

  return (
    <div className='w-11/12 h-[70vh] flex flex-col gap-1 bg-gray-50'>
      <div className='  flex flex-row h-10 items-center gap-2 justify-center w-[15em]'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] text-orange-600'>Explore Cities</h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <h2 className=' font-bold text-2xl'>
        Discover Cities Top Cities <br /> Call Home
      </h2>
      <div className=' w-11/12 flex flex-row items-center justify-between h-[5vh]'>
        <div>
          <h2 className=' text-[small]'>
            Explore vibrant cities where lifestyle, convenience and <br />
            opportunity meet find your next perfect place
          </h2>
        </div>
        <div className=' w-[10%] h-full flex flex-row items-center'>
          <ArrowLeftCircle
            onClick={() => handleScroll('minus')}
            className=' h-3/4 text-orange-600 w-1/2'
          />
          <ArrowRightCircleIcon
            onClick={() => handleScroll('plus')}
            className=' h-3/4 text-orange-600 w-1/2'
          />
        </div>
      </div>
      <div
        style={{ transition: '1s' }}
        className=' flex flex-row w-full border border-gray-300 px-1 rounded-[1em] overflow-hidden gap-1 h-3/5'
      >
        <img
          style={{ transition: '1s', marginLeft: `${scrollMargin}em` }}
          className={`w-full h-full rounded-[1em]`}
          src={cityImageOne}
          alt=''
        />
        <img
          className=' w-full h-full rounded-[1em]'
          src={cityimageTwo}
          alt=''
        />
        <img
          className=' w-full h-full rounded-[1em]'
          src={cityImageThree}
          alt=''
        />
        <img
          className=' w-full h-full rounded-[1em]'
          src={cityImageFour}
          alt=''
        />
        <img
          className=' w-full h-full rounded-[1em]'
          src={cityImageFive}
          alt=''
        />
      </div>
    </div>
  );
}

export default TopCities;
