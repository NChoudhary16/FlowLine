import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import WrapperPng from '../../assets/GradientWrapper.png';

const Wrapper = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const overlayY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const overlayClip = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    ['inset(80% 15% 0% 15%)', 'inset(30% 8% 0% 8%)', 'inset(0% 0% 0% 0%)'],
  );
  const textY = useTransform(scrollYProgress, [0, 1], [40, -10]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0, 0.4, 1]);

  return (
    <section
      ref={containerRef}
      className='relative mt-24 flex justify-center px-4 pb-24'
    >
      <div className='relative max-w-5xl w-full overflow-hidden rounded-[32px] bg-[#090214] shadow-[0_25px_120px_rgba(79,50,101,0.25)]'>
        <img
          src={WrapperPng}
          alt='workflow preview'
          className='w-full brightness-105 contrast-[1.05]'
        />

        <motion.div
          className='pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top,#D8C9F6_0%,rgba(207,176,242,0.75)_35%,transparent_70%)] mix-blend-screen'
          style={{ y: overlayY, clipPath: overlayClip }}
        />

        <motion.div
          className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 px-10 text-center text-white'
          style={{ y: textY, opacity: textOpacity }}
        >
        </motion.div>
      </div>
    </section>
  );
};

export default Wrapper;