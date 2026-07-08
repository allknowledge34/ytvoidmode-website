import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function BenefitsGrid() {
  return (
    <section className="bg-gray-900 py-14 md:py-28">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="max-w-lg mx-auto mb-3 font-bold text-center text-white dark:text-white/90 text-3xl md:text-title-lg">
            The key benefits of YTVoidMode.
          </h2>
          <p className="max-w-2xl mx-auto text-base dark: font-normal leading-6 text-white/50">
            Engineered for productivity. Experience a distraction-free browsing environment that allows you to focus on your deep work.
          </p>
        </div>
        <div className="max-w-[1008px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6">
              <div className="relative flex flex-col justify-between bg-primary-500 rounded-[20px] p-9 md:p-13">
                <div className="max-w-sm mb-32">
                  <h3 className="font-bold text-white text-2xl md:text-3xl mb-4">
                    Achieve Deep Work and Flow State
                  </h3>
                  <p className="text-base text-white/70">
                    Eliminate distractions entirely so you can focus on writing code, reading documentation, and getting things done.
                  </p>
                </div>
                <div>
                  <svg
                    className="absolute left-8 top-[61%] floating-1"
                    width="111"
                    height="34"
                    viewBox="0 0 111 34"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 14.7917C0 7.11814 6.22067 0.897461 13.8943 0.897461H90.8943C98.5679 0.897461 104.789 7.11814 104.789 14.7917C104.789 22.4653 98.5679 28.686 90.8943 28.686H13.8943C6.22067 28.686 0 22.4653 0 14.7917Z"
                      fill="#46B3F0"
                    />


                    <g transform="translate(8, 8) scale(0.5)" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" /><path d="M2 12H22" /><path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" /></g>
                    <text x="23" y="15" dominantBaseline="middle" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="600" fill="white">Website Block</text>
                    <path
                      d="M108.591 25.8477L110.358 32.4513C110.632 33.2094 109.905 33.9465 109.143 33.6842L102.425 32.0006C101.21 31.5826 101.11 29.9045 102.265 29.3443L102.98 28.9978C104.165 28.4232 105.117 27.4596 105.678 26.2676L105.934 25.7233C106.48 24.5631 108.156 24.6416 108.591 25.8477Z"
                      fill="#46B3F0"
                    />
                  </svg>
                  <svg
                    className="absolute right-28 top-[55%] floating-2"
                    width="118"
                    height="34"
                    viewBox="0 0 118 34"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.79028 14.7917C5.79028 7.11814 12.011 0.897461 19.6845 0.897461H103.685C111.358 0.897461 117.579 7.11814 117.579 14.7917C117.579 22.4653 111.358 28.686 103.685 28.686H19.6845C12.011 28.686 5.79028 22.4653 5.79028 14.7917Z"
                      fill="#FF745E"
                    />


                    <g transform="translate(14, 9) scale(0.5)" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></g>
                    <text x="33" y="15" dominantBaseline="middle" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="600" fill="white">Distraction✂️</text>
                    <path
                      d="M8.6284 31.9117L2.02479 33.6795C1.26664 33.9529 0.529565 33.2264 0.791892 32.4644L2.47548 25.7455C2.89344 24.5314 4.5716 24.4306 5.13178 25.5861L5.47823 26.3007C6.05287 27.486 7.01652 28.4384 8.20846 28.9991L8.7528 29.2551C9.913 29.8009 9.83452 31.4768 8.6284 31.9117Z"
                      fill="#FF745E"
                    />
                    <defs>
                      <filter
                        id="filter0_i_9280_145"
                        x="15.374"
                        y="9.79688"
                        width="10.9519"
                        height="10.9521"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                      >
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="BackgroundImageFix"
                          result="shape"
                        />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dx="0.962374" dy="0.962374" />
                        <feGaussianBlur stdDeviation="0.72178" />
                        <feComposite
                          in2="hardAlpha"
                          operator="arithmetic"
                          k2="-1"
                          k3="1"
                        />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="shape"
                          result="effect1_innerShadow_9280_145"
                        />
                      </filter>
                    </defs>
                  </svg>

                  <svg
                    className="right-8 absolute bottom-[15%] floating-3"
                    width="117"
                    height="34"
                    viewBox="0 0 117 34"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 19.7917C6 12.1181 12.2207 5.89746 19.8943 5.89746H102.894C110.568 5.89746 116.789 12.1181 116.789 19.7917C116.789 27.4653 110.568 33.686 102.894 33.686H19.8943C12.2207 33.686 6 27.4653 6 19.7917Z"
                      fill="#FFB128"
                    />


                    <g transform="translate(14, 14.5) scale(0.5)" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></g>
                    <text x="35" y="19.5" dominantBaseline="middle" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="600" fill="white">Focus Mode</text>
                    <path
                      d="M2.77405 8.73533L1.00632 2.13173C0.73293 1.37357 1.45935 0.636499 2.2214 0.898826L8.94025 2.58241C10.1544 3.00037 10.2551 4.67853 9.09967 5.23872L8.38507 5.58517C7.1998 6.1598 6.2474 7.12346 5.68673 8.31539L5.43068 8.85973C4.88494 10.0199 3.20898 9.94146 2.77405 8.73533Z"
                      fill="#FFB128"
                    />
                  </svg>

                  <Image
                    src="/images/benefits/bn-1.svg"
                    className="-mb-8 md:-mb-13 w-full"
                    alt="Deep Work and Flow State Illustration"
                    width={488}
                    height={288}
                    sizes="100vw"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="benefits-bg rounded-[20px] p-12 overflow-hidden">
                <div>
                  <Image
                    src="/images/benefits/bn-2.svg"
                    alt="Digital Discipline Illustration"
                    width={306}
                    height={279}
                  />
                </div>
                <div>
                  <h3 className="font-bold max-w-xs text-white text-2xl md:text-3xl mb-4">
                    Digital Discipline & Focus
                  </h3>
                  <p className="text-base max-w-sm text-white/70">
                    Stop mindlessly scrolling. YTVoidMode enforces digital discipline so your time is spent intentionally.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-12">
              <div className="lg:px-12 p-8 bg-[#2D0B70] lg:pb-0 lg:p-12 relative rounded-[20px] h-full lg:flex lg:flex-row justify-between bg-cover flex-col gap-5">
                <div className="max-w-sm relative z-10">
                  <h3 className="font-bold text-white text-2xl md:text-3xl mb-4">
                    Minimal Memory Usage
                  </h3>
                  <p className="text-base text-white/70 mb-8">
                    Built natively on Manifest V3. No heavy scripts, no telemetry, and minimal impact on your system resources.
                  </p>
                  <Link
                    href="https://chromewebstore.google.com/detail/fipeajdoplbbflhdonaapieficgmekpg?utm_source=item-share-cb"
                    className="font-medium inline-block text-sm text-white rounded-full bg-primary-500 hover:bg-primary-600 transition py-3 px-6"
                  >
                    Add to Chrome
                  </Link>
                </div>
                <div>
                  <Image
                    src="/images/benefits/bn-3.svg"
                    className="hidden lg:block relative z-10"
                    alt="Minimal Memory Usage Illustration"
                    width={359}
                    height={318}
                  />
                </div>
                <Image
                  src="/images/benefits/blur-shape.png"
                  alt="Decorative Blur Background Shape"
                  className="h-full w-full -z-0 absolute top-0 right-0"
                  width={399}
                  height={399}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
