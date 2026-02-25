import React, { useEffect } from 'react';
import Image from 'next/image';

type PopupProps = {
  showPopup: boolean;
  setShowPopup: React.Dispatch<React.SetStateAction<boolean>>;
}

const PopupSucssess: React.FC<PopupProps> = ({ showPopup, setShowPopup }) => {
    useEffect(() => {
        if (showPopup) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = 'visible';
        }
    
        return () => {
          document.body.style.overflow = 'visible';
        };
      }, [showPopup]);
  return (
    <>
      {showPopup && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-[10]">
          <div className="relative bg-white rounded-lg md:p-5 p-2">
            <Image
              rel="preload"
              src="/popup-sucssess.jpg"
              width={1200}
              height={1200}
              alt="Form image"
              quality={100}
              className="md:h-[300px] h-[220px] w-full object-contain"
            />
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-5 right-5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default PopupSucssess;
