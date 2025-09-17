import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'
import img1 from '../assets/one.jpg'
import img2 from '../assets/two.jpg'
import img3 from '../assets/three.jpg'
import img4 from '../assets/four.jpg'
import img5 from '../assets/five.jpg'
import img6 from '../assets/six.jpg'
import img7 from '../assets/seven.jpg'
import img8 from '../assets/eightt.jpg'
import img9 from '../assets/nine.jpg'
import img10 from '../assets/ten.jpg'
import img11 from '../assets/elev.jpg'
import img12 from '../assets/twelve.jpg'
import img13 from '../assets/thirten.jpg'
import img14 from '../assets/forten.jpg'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imgDivRef = useRef(null)
  const imgRef = useRef(null)

  const imgArray = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14,];

  useGSAP(function () {
    gsap.to(imgDivRef.current, {
      scrollTrigger: {
        trigger: imgDivRef.current,
        start: 'top 27%',
        end: "top -100%",
        pin: true,
        pinSpacing:true,
        pinReparent:true,
        scrub: 1,
        pinType:'transform',
        anticipatePin:1,
        invalidateOnRefresh:true,
        onUpdate: (elem) => {
          let itemIndex;
          if (elem.progress<1) {
            itemIndex = Math.floor(elem.progress * imgArray.length)
          }
          else{
            itemIndex=imgArray.length-1
          }
          imgRef.current.src = imgArray[itemIndex]
        }
      }
    })
  })

  return (
    <div>
      <div className='section-1 relative py-1'>
        <div ref={imgDivRef} className='h-[20vw] w-[14.5vw] absolute top-[10%] left-[30.5vw] overflow-hidden'>
          <img ref={imgRef} className='rounded-[1.5vw] h-full w-full object-cover' src={img1} alt="" />
        </div>
        <div className='font-[Lfont2] relative flex flex-col items-center justify-center h-screen top-[20vw]'>
            <h1 className='text-[19vw] leading-[16.5vw] uppercase text-center'>SEVEN7Y TWO</h1>
          </div>
          <div className='pl-[45%] mt-55 z-30 relative'>
            <p className='text-[3.5vw] leading-[3.4vw]'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
          
        </div>
      </div>
      <div className="section-2 h-screen">

      </div>
    </div>

  )
}

export default Agence