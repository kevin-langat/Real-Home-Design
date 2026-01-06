import arrow from '../assets/arrow.png';

function NavBar() {
  return (
    <div className=' w-11/12 h-16 flex pr-32 flex-row items-center justify-between'>
      <div className=' h-full w-2/3 flex flex-row items-center justify-around'>
        <a href=''>Home</a>
        <a href=''>Solution</a>
        <a href=''>About Us</a>
        <a href=''>Properties</a>
        <a href=''>Featured</a>
        <a href=''>Blog</a>
        <a href=''>Our Team</a>
      </div>
      <button className=' font-bold text-[medium] flex flex-row items-center gap-2 justify-center bg-orange-600 text-white rounded-[0.3em] px-6 h-1/2'>
        Contact
      </button>
    </div>
  );
}

export default NavBar;
