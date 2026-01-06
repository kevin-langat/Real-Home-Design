import {
  ArrowLeftCircleIcon,
  ArrowRightCircle,
  ArrowUpLeftFromCircleIcon,
  ArrowUpRightFromCircleIcon,
  Expand,
  Quote,
  Star,
  StarHalf,
} from 'lucide-react';
import humanFaceOne from '../assets/uifaces-human-image (21).jpg';
import humanFaceTwo from '../assets/uifaces-human-image (22).jpg';
import humanFaceThree from '../assets/uifaces-human-image (31).jpg';
import { useState } from 'react';

function Testimonials() {
  const [testimonialNumber, setTestimonialNumber] = useState(1);

  function handleTestimony(direction) {
    if (direction === 'next' && testimonialNumber < 3) {
      setTestimonialNumber(testimonialNumber + 1);
    } else if (direction === 'prev' && testimonialNumber > 1) {
      setTestimonialNumber(testimonialNumber - 1);
    }
  }

  return (
    <div className=' flex  flex-col items-center w-11/12 gap-2 mt-4 h-[68vh]'>
      <div className='  flex flex-row h-10  items-center gap-2 justify-center w-[25em]'>
        <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
        <h2 className=' text-[medium] text-orange-600 font-bold'>
          What Our Clients Say
        </h2>
        <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
          <span className=' w-3/5 h-[2px] rounded-4xl  bg-orange-500'></span>
          <span className=' w-full h-[2px] rounded-4xl bg-black '></span>
        </div>
      </div>
      <div className='h-18 flex  flex-col items-center w-11/12 '>
        <h2 className=' font-bold text-2xl'>Real Stories.Real</h2>
        <h2 className=' font-bold  text-2xl text-orange-600'>Satisfaction</h2>
      </div>
      <div
        style={{ transition: '1s' }}
        className=' flex flex-col gap-4 py-2 items-center w-3/5 border border-gray-500 h-[65%] rounded-2xl bg-gray-50'
      >
        {testimonialNumber === 1 ? (
          <div className=' w-full h-full flex flex-col gap-2 items-center'>
            <div className=' w-11/12  justify-between  h-16 flex flex-row items-center'>
              <div className=' flex flex-row items-center w-1/2 h-full'>
                <img
                  className=' w-1/4 h-full rounded-[0.5em]'
                  src={humanFaceOne}
                  alt=''
                />
                <div className=' flex flex-col items-center gap-0.5 w-full  '>
                  <h2 className=' font-bold '>Cameron Williamson</h2>
                  <h2 className=' text-sm text-gray-600'>
                    {' '}
                    Project Manager(HR)
                  </h2>
                </div>
              </div>

              <Quote className='w-[10%] fill-gray-400 stroke-gray-50 h-11/12 font-bold' />
            </div>
            <div className=' gap-0  flex flex-row items-center justify-start w-11/12 h-6'>
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
            </div>
            <h2 className=' w-11/12 flex-wrap'>
              Working with Real Homes made me buying our first house a seamless
              and exciting experience. Their team was profesional, responsive,
              and truly cared about finding the perfect fit for our family one
            </h2>
            <hr className=' w-11/12 text-gray-300' />
            <div className=' w-11/12 h-1/4 flex justify-end flex-row items-center'>
              <div className=' w-1/4 h-1/2 flex flex-row items-center justify-center gap-2'>
                <ArrowLeftCircleIcon
                  onClick={() => handleTestimony('prev')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
                <ArrowRightCircle
                  onClick={() => handleTestimony('next')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
              </div>
            </div>
          </div>
        ) : testimonialNumber === 2 ? (
          <div
            style={{ transition: '1s ease-in' }}
            className=' w-full h-full flex flex-col gap-2 items-center'
          >
            <div className=' w-11/12  justify-between  h-16 flex flex-row items-center'>
              <div className=' flex flex-row items-center w-1/2 h-full'>
                <img
                  className=' w-1/4 h-full rounded-[0.5em]'
                  src={humanFaceTwo}
                  alt=''
                />
                <div className=' flex flex-col items-center gap-0.5 w-full  '>
                  <h2 className=' font-bold '>Dylan Wells</h2>
                  <h2 className=' text-sm text-gray-600'>
                    Lazarus Group Manager
                  </h2>
                </div>
              </div>

              <Quote className='w-[10%] fill-gray-400 stroke-gray-50 h-11/12 font-bold' />
            </div>
            <div className=' gap-0  flex flex-row items-center justify-start w-11/12 h-6'>
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
            </div>
            <h2 className=' w-11/12 flex-wrap'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi
              ratione suscipit doloremque iste itaque sequi ex quo mollitia est,
              inventore dolores illo deleniti impedit, eos ea facere sed
              voluptate dolor.
            </h2>
            <hr className=' w-11/12 text-gray-300' />
            <div className=' w-11/12 h-1/4 flex justify-end flex-row items-center'>
              <div className=' w-1/4 h-1/2 flex flex-row items-center justify-center gap-2'>
                <ArrowLeftCircleIcon
                  onClick={() => handleTestimony('prev')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
                <ArrowRightCircle
                  onClick={() => handleTestimony('next')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
              </div>
            </div>
          </div>
        ) : (
          <div className=' w-full h-full flex flex-col gap-2 items-center'>
            <div className=' w-11/12  justify-between  h-16 flex flex-row items-center'>
              <div className=' flex flex-row items-center w-1/2 h-full'>
                <img
                  className=' w-1/4 h-full rounded-[0.5em]'
                  src={humanFaceThree}
                  alt=''
                />
                <div className=' flex flex-col items-center gap-0.5 w-full  '>
                  <h2 className=' font-bold '>Lily Lee</h2>
                  <h2 className=' text-sm text-gray-600'>
                    Wells Fargo Accountant
                  </h2>
                </div>
              </div>

              <Quote className='w-[10%] fill-gray-400 stroke-gray-50 h-11/12 font-bold' />
            </div>
            <div className=' gap-0  flex flex-row items-center justify-start w-11/12 h-6'>
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <Star className=' h-3/5 stroke-amber-500 fill-amber-500' />
              <StarHalf className=' h-3/5 stroke-amber-500 fill-amber-500' />
            </div>
            <h2 className=' w-11/12 flex-wrap'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum
              porro incidunt adipisci enim tempore aliquid, fugiat explicabo.
              Dolores accusamus natus, reiciendis nostrum pariatur corporis eum
              itaque deserunt iusto. Impedit, minus?
            </h2>
            <hr className=' w-11/12 text-gray-300' />
            <div className=' w-11/12 h-1/4 flex justify-end flex-row items-center'>
              <div className=' w-1/4 h-1/2 flex flex-row items-center justify-center gap-2'>
                <ArrowLeftCircleIcon
                  onClick={() => handleTestimony('prev')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
                <ArrowRightCircle
                  onClick={() => handleTestimony('next')}
                  className=' stroke-orange-600 w-1/4 h-full'
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Testimonials;
