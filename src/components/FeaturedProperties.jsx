import { useState } from 'react';
import featuredImageOne from '../assets/img156.jpeg';
import featuredImageTwo from '../assets/img177.jpeg';
import featuredImageThree from '../assets/img221.jpeg';
import featuredImageFour from '../assets/img239.jpeg';
import featuredImageFive from '../assets/img274.jpeg';
import featuredImageSix from '../assets/img275.jpeg';
import {
  Bath,
  BedDoubleIcon,
  MapPin,
  RulerDimensionLineIcon,
} from 'lucide-react';

function FeaturedProperties() {
  const [activeButton, setActiveButton] = useState('view all');

  return (
    <div className=' mt-10 flex flex-col w-full items-center h-[175vh]'>
      <div className='  flex flex-row h-10 gap-1 items-center justify-start w-11/12'>
        <div className=' flex flex-col w-[5%] h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] font-bold text-orange-600'>
          Latest Properties
        </h2>
        <div className=' flex flex-col w-[5%] h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className=' flex flex-row items-center h-[5%] justify-between w-11/12'>
        <h2 className=' font-bold '>Featured Properties</h2>
        <div className=' w-1/2 flex flex-row items-center h-full justify-around'>
          <button
            onClick={() => setActiveButton('view all')}
            style={
              activeButton === 'view all'
                ? { backgroundColor: '#000', color: '#fff' }
                : { backgroundColor: '#fff', color: '#000' }
            }
            className='hover:border-blue-400  hover:text-white text-black border border-gray-300 px-6 rounded-[0.5em] h-[68%] '
          >
            View All
          </button>
          <button
            onClick={() => setActiveButton('apartment')}
            style={
              activeButton === 'apartment'
                ? { backgroundColor: '#000', color: '#fff' }
                : { backgroundColor: '#fff', color: '#000' }
            }
            className=' hover:border-blue-400   text-black border border-gray-300 px-6 rounded-[0.5em] h-[68%] '
          >
            Apartment
          </button>
          <button
            onClick={() => setActiveButton('commercial')}
            style={
              activeButton === 'commercial'
                ? { backgroundColor: '#000', color: '#fff' }
                : { backgroundColor: '#fff', color: '#000' }
            }
            className=' hover:border-blue-400 text-black border border-gray-300 px-6 rounded-[0.5em] h-[68%] '
          >
            Commercial
          </button>
          <button
            onClick={() => setActiveButton('land')}
            style={
              activeButton === 'land'
                ? { backgroundColor: '#000', color: '#fff' }
                : { backgroundColor: '#fff', color: '#000' }
            }
            className=' hover:border-blue-400  text-black border border-gray-300 px-6 rounded-[0.5em] h-[68%] '
          >
            Land
          </button>
          <button
            onClick={() => setActiveButton('farm')}
            style={
              activeButton === 'farm'
                ? { backgroundColor: '#000', color: '#fff' }
                : { backgroundColor: '#fff', color: '#000' }
            }
            className=' hover:border-blue-400 hover:bg-black hover:text-white text-black border border-gray-300 px-6 rounded-[0.5em] h-[68%] '
          >
            Farm
          </button>
        </div>
      </div>
      <div className=' grid grid-cols-3 w-11/12 h-[90%] gap-4 p-6 '>
        <div className=' w-11/12 border h-[30em] border-gray-200 shadow shadow-black gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageOne}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Cozy Mountain Cabin</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 150,500</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
        <div className=' w-11/12 border h-[30em] border-gray-200 shadow shadow-black gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageTwo}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Modern Apartment</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 49,700</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
        <div className=' w-11/12 border h-[30em] shadow shadow-black border-gray-200 gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageThree}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Cozy Cottage</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 72,000</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
        <div className=' w-11/12 border h-[30em] shadow shadow-black border-gray-200 gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageFour}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Seaside Villa</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 65,000</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
        <div className=' w-11/12 border h-[30em] shadow shadow-black border-gray-200 gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageFive}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Charming Beach House</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 240,000</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
        <div className=' w-11/12 border h-[30em] shadow shadow-black border-gray-200 gap-2 flex flex-col items-center rounded-[1em]'>
          <img
            src={featuredImageSix}
            className=' rounded-t-[1em] w-full h-[50%]'
            alt=''
          />
          <h2 className='font-bold'>Contemporary Loft</h2>
          <h2 className=' flex flex-row w-full '>
            <MapPin className=' text-orange-600 h-11/12 ' /> 39582 Nairobi,Kenya
          </h2>
          <div className=' w-full gap-2 flex flex-col'>
            <hr className=' text-gray-300' />
            <div className=' w-full h-[6vh] justify-around flex flex-row items-center'>
              <div className=' flex flex-row justify-around items-center'>
                <BedDoubleIcon />
                <h2>Bed 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <Bath />
                <h2>Bath 2</h2>
              </div>
              <hr className=' h-11/12 bg-gray-300 w-[1px]' />
              <div className=' flex flex-row justify-around items-center'>
                <RulerDimensionLineIcon />
                <h2>1500 sqft</h2>
              </div>
            </div>
            <hr className=' text-gray-300' />
          </div>
          <div className=' flex flex-col gap-2 items-center  w-11/12'>
            <h2 className=' font-bold text-2xl text-orange-600'>$ 50,800</h2>
            <button className=' font-bold text-[medium] border border-gray-400 bg-white w-[50%] text-black rounded-[1em] h-[2em]'>
              View More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturedProperties;
