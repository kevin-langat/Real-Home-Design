import { Bath, Bed, MapPin, RulerDimensionLineIcon } from 'lucide-react';
import humanImage from '../assets/uifaces-human-image (21).jpg';
import humanImageTwo from '../assets/uifaces-human-image (17).jpg';
import houseImageOne from '../assets/img27.jpeg';
import houseImageTwo from '../assets/img273.jpeg';

function PropertiesForSale() {
  return (
    <div className=' flex p-2 gap-2 flex-col h-[70vh] w-11/12'>
      <div className='  flex flex-row h-10 items-center gap-2 justify-center w-[20em]'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] w-3/4 text-orange-600'>
          Listed Properties For Sale
        </h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className=' w-11/12 flex flex-row h-16  items-center justify-between'>
        <h2 className=' font-bold text-2xl'>
          Discover Exceptional Homes <br /> For Sale{' '}
        </h2>
        <button className=' font-bold text-[medium] flex flex-row items-center gap-2 justify-center bg-orange-600 text-white rounded-[3em] px-6 h-3/5'>
          Browse More
        </button>
      </div>
      <div className=' w-full flex flex-row gap-[2%] h-3/4'>
        <div className=' flex flex-row relative items-center w-[49%]'>
          <img
            className=' rounded-[0.7em] w-[70%] h-full'
            src={houseImageOne}
            alt=''
          />
          <span className=' absolute w-20 text-orange-600  rounded-full font-bold h-6 flex flex-col items-center bg-white top-1 left-1'>
            For sale
          </span>
          <div className=' w-3/5 left-[40%] shadow shadow-black rounded-[0.7em] flex flex-col bg-white absolute gap-2  items-center  h-3/4'>
            <div className=' flex flex-col h-14 items-center w-full'>
              <h2 className=' font-bold'>Seaside Villa</h2>
              <p className=' flex flex-row items-center'>
                <MapPin className=' w-4 h-4' /> 3756 Rohan Estates, Newyork
              </p>
            </div>
            <hr className=' w-full text-gray-500 ' />
            <div className=' flex flex-row items-center w-full gap-1'>
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center '>
                <Bed />
                <h2>Bed</h2>
              </div>
              <hr className=' h-11/12 bg-gray-500 w-[1px]' />
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center'>
                <Bath />
                <h2>Bath</h2>
              </div>
              <hr className=' h-11/12 bg-gray-500 w-[1px]' />
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center '>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' w-full text-gray-500 ' />
            <div className=' h-10 flex flex-row w-11/12 px-6 items-center justify-between '>
              <h2 className=' font-bold'>$179,500</h2>
              <button
                style={{ transition: '0.3s' }}
                className=' text-[medium] border hover:bg-orange-500 border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'
              >
                View More
              </button>
            </div>
            <div className=' flex flex-row  w-11/12 items-center justify-start  gap-2 h-18'>
              <img
                className='  w-[20%] h-3/4 rounded-full '
                src={humanImage}
                alt=''
              />

              <div className=' flex flex-col h-3/5 w-3/5 items-start justify-center'>
                <h2 className=' font-bold'>Alejandro Ramirez</h2>
                <h2 className=' text-gray-700'>Senior Developer</h2>
              </div>
            </div>
          </div>
        </div>
        <div className=' flex flex-row relative items-center w-[49%]'>
          <img
            className=' rounded-[0.7em] w-[70%] h-full'
            src={houseImageTwo}
            alt=''
          />
          <span className=' absolute w-20 text-orange-600  rounded-full font-bold h-6 flex flex-col items-center bg-white top-1 left-1'>
            For sale
          </span>
          <div className=' w-3/5 left-[40%] shadow shadow-black rounded-[0.7em] flex flex-col bg-white absolute gap-2  items-center  h-3/4'>
            <div className=' flex flex-col h-14 items-center w-full'>
              <h2 className=' font-bold'>Seaside Villa</h2>
              <p className=' flex flex-row items-center'>
                <MapPin className=' w-4 h-4' /> 3756 Rohan Estates, Newyork
              </p>
            </div>
            <hr className=' w-full text-gray-500 ' />
            <div className=' flex flex-row items-center w-full gap-1'>
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center '>
                <Bed />
                <h2>Bed</h2>
              </div>
              <hr className=' h-11/12 bg-gray-500 w-[1px]' />
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center'>
                <Bath />
                <h2>Bath</h2>
              </div>
              <hr className=' h-11/12 bg-gray-500 w-[1px]' />
              <div className=' flex w-1/3 flex-row items-center gap-1 justify-center '>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' w-full text-gray-500 ' />
            <div className=' h-10 flex flex-row w-11/12 px-6 items-center justify-between '>
              <h2 className=' font-bold'>$179,500</h2>
              <button
                style={{ transition: '0.3s' }}
                className=' text-[medium] border hover:bg-orange-500 border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'
              >
                View More
              </button>
            </div>
            <div className=' flex flex-row  w-11/12 items-center justify-start  gap-2 h-18'>
              <img
                className='  w-[20%] h-3/4 rounded-full '
                src={humanImageTwo}
                alt=''
              />

              <div className=' flex flex-col h-3/5 w-3/5 items-start justify-center'>
                <h2 className=' font-bold'>Alejandro Ramirez</h2>
                <h2 className=' text-gray-700'>Senior Developer</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertiesForSale;
