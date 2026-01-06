import {
  Building,
  Facebook,
  Instagram,
  Linkedin,
  LucideMail,
  LucideMapPin,
  LucidePhoneCall,
  Mail,
  MessageCircle,
  Twitter,
} from 'lucide-react';
import React from 'react';

function Footer() {
  return (
    <div className=" p-6 text-gray-400 w-full flex flex-col mt-10 h-[67vh] bg-black items-center">
      <div className=" flex flex-row items-start gap-3">
        <div className=" flex flex-col items-center gap-2 w-[25%]">
          <h2 style={{ fontFamily: 'cursive' }}>Real Homes</h2>
          <h2>
            Real Homes Estate Solutions is committed to helping you find, sell
            or rent property woth ease.Trusted guidance,quality service, and
            results that move you.
          </h2>
          <div className=" mt-3 flex gap-4 w-full h-40  flex-col items-center">
            <div className=" flex gap-2 flex-row items-center w-full ">
              <LucidePhoneCall />
              <h2 className=" flex flex-row items-center gap-1 w-full">
                +254 (720) 8764
              </h2>
            </div>
            <div className=" gap-2 flex flex-row items-center w-full ">
              <Mail />

              <h2 className=" flex flex-row items-center gap-1 w-full">
                realhomes@gmail.om
              </h2>
            </div>
            <div className=" gap-2 flex flex-row items-center w-full ">
              <LucideMapPin />
              <h2 className=" flex flex-row items-center gap-1 w-full">
                West 2nd lane Inner Circular road, New York City
              </h2>
            </div>
          </div>
        </div>
        <div className=" flex   gap-4 h-full flex-col items-center w-[20%]">
          <h2 className=" font-bold">Featured Houses</h2>
          <h2>Villa</h2>
          <h2>Commercial</h2>
          <h2>Farm Houses </h2>
          <h2>Apartments</h2>
          <h2>PenthHouses</h2>
        </div>
        <div className=" flex   gap-4 h-full flex-col items-center w-[20%]">
          <h2 className=" font-bold">Quick Links</h2>
          <h2>Strategy Services</h2>
          <h2>Management</h2>
          <h2>Privacy & Policy </h2>
          <h2>Sitemap</h2>
          <h2>Terms & Conditions</h2>
        </div>
        <div className=" flex  gap-4 h-full flex-col items-center w-[20%]">
          <h2 className=" font-bold">Support </h2>
          <h2>Help Center</h2>
          <h2>FAQs</h2>
          <h2>Contact Us </h2>
          <h2>Ticket Suppport</h2>
          <h2>Live Chat</h2>
        </div>
        <div className=" flex  gap-4 h-full flex-col items-center w-[20%]">
          <h2 className=" font-bold">Social Media </h2>
          <Facebook />
          <Twitter />
          <Linkedin />
          <Mail />
          <Instagram />
        </div>
      </div>
      <hr className=" text-gray-700 w-full" />
      <div className='className=" flex flex-row w-full cursor-pointer items-center gap-2 justify-center '>
        <h2 className="hover:text-gray-600 peer">
          CopyRight&copy;2025 Real Homes.All Rights Reserved. Langat.Org{' '}
        </h2>
        <Building className=" peer-hover:stroke-orange-600 h-4" />
      </div>
    </div>
  );
}

export default Footer;
