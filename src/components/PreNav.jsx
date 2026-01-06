import callImage from '../assets/call.png';
import globeImage from '../assets/ic_settings_roaming.png';
import cartImage from '../assets/cart.png';
import moonImage from '../assets/theme.png';
import { Moon } from 'lucide-react';
function PreNav() {
  return (
    <div className='w-11/12 px-6 flex flex-row items-center justify-between h-12 border-b-[0.5px] border-gray-200'>
      <div>
        <h2
          style={{ fontFamily: 'cursive' }}
          className=' font-bold text-orange-600'
        >
          Real Homes
        </h2>
        <p className=' text-[smaller]'>Real estate solution </p>
      </div>

      <div className=' flex flex-row items-center justify-center'>
        <img
          className=' bg-orange-600 p-1 rounded-[50%] w-7 h-3/4'
          src={callImage}
          alt=''
        />
        <div className=' flex flex-col items-center justify-around'>
          <h2>Call Anytime</h2>
          <h2 className=' font-bold text-[small]'>+254 (720) 4653</h2>
        </div>
      </div>

      <div className=' w-1/4  flex flex-row justify-around items-center h-11/12 '>
        <div className=' w-[35%] border border-gray-400 rounded-2xl flex flex-row items-center h-3/5'>
          <img src={globeImage} className='w-1/3 h-full' alt='' />

          <h2 className=' text-[smaller]'>English</h2>
        </div>
        <span className='  h-7 w-[0.5px] bg-gray-400'></span>
        <img className=' w-[10%]  h-[55%]' src={cartImage} alt='' />
        <button className=' text-[smaller] bg-orange-600 px-2 py-1 rounded-4xl border-0  text-white'>
          Sign Up
        </button>
        <Moon />
      </div>
    </div>
  );
}

export default PreNav;
