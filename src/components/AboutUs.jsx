import imageOne from '../assets/img2.jpeg';
import imageTwo from '../assets/img275.jpeg';
import imageThree from '../assets/img32.jpeg';
import imageFour from '../assets/img13.jpg';
import imageFive from '../assets/img7.jpeg';
import callImage from '../assets/call.png';
import {
  FileVolumeIcon,
  HousePlus,
  LucidePhoneCall,
  MessageSquareDiffIcon,
  PhoneCallIcon,
  SparklesIcon,
} from 'lucide-react';

function AboutUs() {
  return (
    <div className=' w-11/12 mb-11 h-[90vh] flex flex-row items-start'>
      <div className=' w-3/5 flex flex-row gap-6 h-[80%]'>
        <div className=' w-1/4 h-full flex flex-col items-end gap-2'>
          <img
            className=' w-[95%] h-2/5 rounded-[0.5em]'
            src={imageOne}
            alt=''
          />
          <img
            className=' w-[75%] h-1/3 rounded-[0.5em]'
            src={imageTwo}
            alt=''
          />
        </div>
        <div className=' w-[42%] h-full'>
          <img
            className=' w-full h-full rounded-[1em]'
            src={imageFive}
            alt=''
          />
        </div>
        <div className=' w-1/4 h-full flex flex-col items-start justify-end gap-2'>
          <img
            className=' w-[75%] h-1/3 rounded-[0.5em]'
            src={imageFour}
            alt=''
          />
          <img
            className=' w-[95%] h-2/5 rounded-[0.5em]'
            src={imageThree}
            alt=''
          />
        </div>
      </div>
      <div className=' w-[45%]  flex flex-col items-center h-full'>
        <div className='  flex flex-row h-16 items-center justify-around w-1/2'>
          <div className=' flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center'>
            <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
            <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
          </div>
          <h2 className=' text-2xl'>About Us</h2>
          <div className=' flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center'>
            <span className=' w-3/5 h-[3px] rounded-4xl  bg-orange-500'></span>
            <span className=' w-full h-[3px] rounded-4xl bg-black '></span>
          </div>
        </div>
        <div className=' flex flex-col gap-2 items-center w-11/12'>
          <h2 className='font-bold text-2xl'>
            Build On Trust, Driven By <br /> Experience
          </h2>
          <p>
            At Real Homes Estate Solutions, we are committted to delivering
            exceptional experience by ,matching people with places they can
            truly call home. With a focus on transparency, quality and client
            care, we turn your property goals into reality
          </p>
        </div>
        <div className='  grid mt-4 rounded-[0.5em] bg-gray-50 border border-gray-200 p-3 grid-cols-2 h-[55%]  w-11/12'>
          <div className='flex flex-col w-11/12'>
            <SparklesIcon />
            <h2 className=' font-bold '>Quality Service</h2>
            <h2 className=' text-[small]'>
              We deliver precision, care, and attention to every detail
            </h2>
          </div>
          <div className='flex flex-col'>
            <FileVolumeIcon />
            <h2 className=' font-bold '>Client Voices</h2>
            <h2 className=' text-[small]'>
              Real feedback that fuels our growth
            </h2>
          </div>
          <div className='flex flex-col'>
            <MessageSquareDiffIcon />
            <h2 className=' font-bold '>Trusted Support</h2>
            <h2 className=' text-[small]'>
              Discover homes that reflect your lifestyle and needs
            </h2>
          </div>
          <div className='flex flex-col'>
            <HousePlus />
            <h2 className=' font-bold '>Live Your Space</h2>
            <h2 className=' text-[small]'>
              We handle very step with integrity and care
            </h2>
          </div>
          <div className='flex flex-col items-center justify-center'>
            <button className=' font-bold  text-[medium] bg-orange-600 w-[70%] text-white rounded-[3em] h-3/5'>
              More About Us
            </button>
          </div>
          <div className=' h-full  flex flex-row items-center gap-2 justify-start'>
            <PhoneCallIcon />
            <div className=' flex flex-col items-center justify-center'>
              <h2>Free Consulting</h2>
              <h2 className=' font-bold text-[small]'>+254 (720) 4653</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
