import { ArrowDownIcon } from 'lucide-react';
import { useState } from 'react';

function FAQS() {
  const [activeFaq, setActiveFaq] = useState(0);
  return (
    <div className=" w-11/12  mt-4 items-center h-[70vh] flex flex-row">
      <div className="  w-2/5 h-full gap-4  flex flex-col items-center">
        <div className="  flex flex-row h-10  items-center gap-2 justify-center w-[25em]">
          <div className=" flex flex-col w-1/4 h-3/5 items-end gap-1 justify-center">
            <span className=" w-3/5 h-[2px] rounded-4xl  bg-orange-500"></span>
            <span className=" w-full h-[2px] rounded-4xl bg-black "></span>
          </div>
          <h2 className=" text-[medium] text-orange-600 font-bold">FAQS</h2>
          <div className=" flex flex-col w-1/4 h-3/5 items-start gap-1  justify-center">
            <span className=" w-3/5 h-[2px] rounded-4xl  bg-orange-500"></span>
            <span className=" w-full h-[2px] rounded-4xl bg-black "></span>
          </div>
        </div>
        <div className="h-18 flex  flex-col items-center w-11/12 ">
          <h2 className=" font-bold text-2xl">Your Questions,</h2>
          <h2 className=" font-bold  text-2xl text-orange-600">Answered</h2>
        </div>
        <h2 className=" w-3/4">
          We are here to help! Find answers to common questions about buying,
          selling, renting and working with real homes
        </h2>
        <button className=" font-bold  text-[medium] bg-orange-600 w-[50%] text-white rounded-[3em] h-[10%]">
          Free Consultation
        </button>
      </div>
      <div className=" w-3/5 h-full py-9  flex flex-col justify-around gap-3 items-center">
        <div
          style={{ transition: '0.5s' }}
          className={`${
            activeFaq === 1 ? 'h-35' : 'h-20'
          } w-11/12 gap-[2%]  bg-gray-100 rounded-[0.7em] flex flex-col items-center border border-gray-300 `}
        >
          <div
            className={`flex flex-row items-center w-full px-4 justify-between ${
              activeFaq === 1 ? 'h-[40%]' : 'h-full'
            } `}
          >
            <h2
              onMouseOver={() => {
                setActiveFaq(1);
              }}
              className=" cursor-pointer font-bold"
            >
              1. How do I start the buying process?
            </h2>
            <ArrowDownIcon
              style={
                activeFaq === 1
                  ? {
                      transform: 'rotate(180deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
                  : {
                      transform: 'rotate(360deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
              }
              onClick={() => {
                activeFaq == 1 ? setActiveFaq(0) : setActiveFaq(1);
              }}
            />
          </div>
          <hr
            className={`${
              activeFaq === 1 ? 'block' : 'hidden'
            } w-[100%] text-gray-400`}
          />
          <div
            className={`${
              activeFaq === 1 ? 'block' : 'hidden'
            }   w-full h-[55%] px-4`}
          >
            <h2 className="w-[80%] text-gray-500 text-[smaller] font-bold">
              Begin by contacting one of our expert agents who will guide you
              through every step from property search to closing.
            </h2>
          </div>
        </div>
        <div
          style={{ transition: '0.5s' }}
          className={`${
            activeFaq === 2 ? 'h-35' : 'h-20'
          } w-11/12 gap-[2%]  bg-gray-100 rounded-[0.7em] flex flex-col items-center border border-gray-300 `}
        >
          <div
            className={`flex flex-row items-center w-full px-4 justify-between ${
              activeFaq === 2 ? 'h-[40%]' : 'h-full'
            } `}
          >
            <h2
              onMouseOver={() => {
                setActiveFaq(2);
              }}
              className=" cursor-pointer font-bold"
            >
              2. How do I schedule a property viewing?
            </h2>
            <ArrowDownIcon
              style={
                activeFaq === 2
                  ? {
                      transform: 'rotate(180deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
                  : {
                      transform: 'rotate(360deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
              }
              onClick={() => {
                activeFaq == 2 ? setActiveFaq(0) : setActiveFaq(2);
              }}
            />
          </div>
          <hr
            className={`${
              activeFaq === 2 ? 'block' : 'hidden'
            } w-[100%] text-gray-400`}
          />
          <div
            className={`${
              activeFaq === 2 ? 'block' : 'hidden'
            }   w-full h-[55%] px-4`}
          >
            <h2 className="w-[80%] text-gray-500 text-[smaller] font-bold">
              Begin by contacting one of our expert agents who will guide you
              through every step from property search to closing.
            </h2>
          </div>
        </div>
        <div
          style={{ transition: '0.5s' }}
          className={`${
            activeFaq === 3 ? 'h-35' : 'h-20'
          } w-11/12 gap-[2%]  bg-gray-100 rounded-[0.7em] flex flex-col items-center border border-gray-300 `}
        >
          <div
            className={`flex flex-row items-center w-full px-4 justify-between ${
              activeFaq === 3 ? 'h-[40%]' : 'h-full'
            } `}
          >
            <h2
              onMouseOver={() => {
                setActiveFaq(3);
              }}
              className=" cursor-pointer font-bold"
            >
              3. What documents do I need to sell my property?
            </h2>
            <ArrowDownIcon
              style={
                activeFaq === 3
                  ? {
                      transform: 'rotate(180deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
                  : {
                      transform: 'rotate(360deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
              }
              onClick={() => {
                activeFaq == 3 ? setActiveFaq(0) : setActiveFaq(3);
              }}
            />
          </div>
          <hr
            className={`${
              activeFaq === 3 ? 'block' : 'hidden'
            } w-[100%] text-gray-400`}
          />
          <div
            className={`${
              activeFaq === 3 ? 'block' : 'hidden'
            }   w-full h-[55%] px-4`}
          >
            <h2 className="w-[80%] text-gray-500 text-[smaller] font-bold">
              Begin by contacting one of our expert agents who will guide you
              through every step from property search to closing.
            </h2>
          </div>
        </div>
        <div
          style={{ transition: '0.5s' }}
          className={`${
            activeFaq === 4 ? 'h-35' : 'h-20'
          } w-11/12 gap-[2%]  bg-gray-100 rounded-[0.7em] flex flex-col items-center border border-gray-300 `}
        >
          <div
            className={`flex flex-row items-center w-full px-4 justify-between ${
              activeFaq === 4 ? 'h-[40%]' : 'h-full'
            } `}
          >
            <h2
              onMouseOver={() => {
                setActiveFaq(4);
              }}
              className=" cursor-pointer font-bold"
            >
              4. How does the rental application process work?
            </h2>
            <ArrowDownIcon
              style={
                activeFaq === 4
                  ? {
                      transform: 'rotate(180deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
                  : {
                      transform: 'rotate(360deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
              }
              onClick={() => {
                activeFaq == 4 ? setActiveFaq(0) : setActiveFaq(4);
              }}
            />
          </div>
          <hr
            className={`${
              activeFaq === 4 ? 'block' : 'hidden'
            } w-[100%] text-gray-400`}
          />
          <div
            className={`${
              activeFaq === 4 ? 'block' : 'hidden'
            }   w-full h-[55%] px-4`}
          >
            <h2 className="w-[80%] text-gray-500 text-[smaller] font-bold">
              Begin by contacting one of our expert agents who will guide you
              through every step from property search to closing.
            </h2>
          </div>
        </div>
        <div
          style={{ transition: '0.5s' }}
          className={`${
            activeFaq === 5 ? 'h-35' : 'h-20'
          } w-11/12 gap-[2%]  bg-gray-100 rounded-[0.7em] flex flex-col items-center border border-gray-300 `}
        >
          <div
            className={`flex flex-row items-center w-full px-4 justify-between ${
              activeFaq === 5 ? 'h-[40%]' : 'h-full'
            } `}
          >
            <h2
              onMouseOver={() => {
                setActiveFaq(5);
              }}
              className=" cursor-pointer font-bold"
            >
              5. Can I get assistance with mortgage options?
            </h2>
            <ArrowDownIcon
              style={
                activeFaq === 5
                  ? {
                      transform: 'rotate(180deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
                  : {
                      transform: 'rotate(360deg)',
                      transition: '0.4s',
                      cursor: 'pointer',
                    }
              }
              onClick={() => {
                activeFaq == 5 ? setActiveFaq(0) : setActiveFaq(5);
              }}
            />
          </div>
          <hr
            className={`${
              activeFaq === 5 ? 'block' : 'hidden'
            } w-[100%] text-gray-400`}
          />
          <div
            className={`${
              activeFaq === 5 ? 'block' : 'hidden'
            }   w-full h-[55%] px-4`}
          >
            <h2 className="w-[80%] text-gray-500 text-[smaller] font-bold">
              Begin by contacting one of our expert agents who will guide you
              through every step from property search to closing.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQS;
