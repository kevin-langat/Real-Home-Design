import HeroImage from '../assets/logo.jpg';
import locationImage from '../assets/msg_status_location.png';
import graphicImage from '../assets/ic_graphic_eq.png';

function Hero() {
  return (
    <div className=' w-11/12  relative h-[80vh]'>
      <img className='w-full h-full' src={HeroImage} alt='' />
      <div className=' absolute w-full gap-5 flex flex-col h-1/2 items-center  top-1/4 '>
        <h1 className=' text-orange-600 font-bold ml-84 text-4xl w-3/4'>
          Your Perfect Home Found <br /> With Real Homes
        </h1>
        <div className=' w-3/4 h-14 font-bold shadow-2xl shadow-black pb-1 flex flex-row items-center rounded-[5em] px-2 justify-around bg-amber-50'>
          <div className=' flex flex-col w-1/4 h-11/12 items-center justify-around'>
            <h2 className=' text-[smaller] '>Property Type</h2>
            <select
              className=' text-[smaller] font-light w-3/4 h-3/5  bg-gray-200 border rounded-[0.5em] border-gray-300'
              name='property'
              id='property'
            >
              <option className=' text-[smaller]' value=' villa'>
                Villa
              </option>
            </select>
          </div>
          <div className=' flex flex-col w-1/4 h-11/12 items-center justify-around'>
            <h2 className=' text-[smaller] '>Location</h2>
            <input
              className=' text-[smaller] w-3/4  h-3/5 font-light px-2  bg-gray-200 border rounded-[0.5em] border-gray-300'
              name='location'
              id='location'
              placeholder='Anywhere'
            />
          </div>
          <div className=' w-1/4 flex flex-row justify-between px-3 items-center  h-11/12'>
            <img src={locationImage} alt='' />
            <div className=' flex w-[80%] flex-col h-full items-center justify-between '>
              <h2 className=' text-[smaller] '>Keyword</h2>
              <input
                className=' text-[smaller] w-11/12 text-black  font-light px-2  h-3/5 bg-gray-100  rounded-[0.5em]'
                name='keyword'
                id='keyword'
                placeholder='Looking for?'
              />
            </div>
          </div>
          <div className=' w-[13%] h-3/5 justify-between px-1 rounded-2xl border flex flex-row items-center border-gray-400 '>
            <h2 className='font-bold text-[smaller]'>Advanced</h2>
            <img src={graphicImage} className=' ' alt='' />
          </div>
          <button className=' w-[10%] text-[smaller] flex flex-row items-center justify-center bg-orange-600 text-white rounded-[2em] px-3 h-3/5'>
            Search
          </button>
        </div>
        <div className='  w-2/5 flex flex-row justify-around gap-2 items-center  h-1/8'>
          <div className=' bg-orange-700 w-1/4 text-white border font-light text-center border-gray-400 rounded-3xl h-3/4'>
            <h2>Villas</h2>
          </div>
          <div className=' bg-orange-700 w-1/4 text-white border font-light text-center border-gray-400 rounded-3xl h-3/4'>
            <h2>Townhouse</h2>
          </div>
          <div className=' bg-orange-700 w-1/4 border text-white font-light text-center border-gray-400 rounded-3xl h-3/4'>
            <h2>Apartments</h2>
          </div>
          <div className=' bg-orange-700 w-1/4  text-white border font-light text-center border-gray-400 rounded-3xl h-3/4'>
            <h2>Penthhouse</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
