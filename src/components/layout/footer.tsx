import { getCurrentYear } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900">
      <span className="absolute top-0 -translate-x-1/2 left-1/2">
        <svg
          width="1260"
          height="457"
          viewBox="0 0 1260 457"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_11105_867)">
            <circle cx="630" cy="-173.299" r="230" fill="#3B2EFF" />
          </g>
          <defs>
            <filter
              id="filter0_f_11105_867"
              x="0"
              y="-803.299"
              width="1260"
              height="1260"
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
              <feGaussianBlur
                stdDeviation="200"
                result="effect1_foregroundBlur_11105_867"
              />
            </filter>
          </defs>
        </svg>
      </span>
      <div className="relative z-10 py-16 xl:py-24">
        <div className="container px-5 mx-auto sm:px-7">
          <div className="grid gap-y-8 gap-x-6 lg:grid-cols-12">
            <div className="lg:col-span-3 xl:col-span-4">
              <div>
                <Link href="/" className="block mb-6">
                  <Image
                    src="/images/logo-white.svg"
                    alt="logo"
                    width={128}
                    height={32}
                  />
                </Link>
                <p className="block text-sm text-gray-400 mb-9">
                  YTVoidMode is a privacy-first browser productivity extension designed to block distractions, remove addictive layouts, and help you stay focused. 100% Offline. Zero Tracking.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="grid sm:grid-cols-3 gap-7">
                <div>
                  <span className="block mb-6 text-sm text-gray-400">
                    Services
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Home
                    </Link>
                    <Link
                      href="#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Features
                    </Link>
                    <Link
                      href="#faq"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      FAQ
                    </Link>
                    <Link
                      href="#"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Documentation
                    </Link>
                    <Link
                      href="/privacy"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                  </nav>
                </div>
                <div>
                  <span className="block mb-6 text-sm text-gray-400">
                    Product
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="https://chromewebstore.google.com/detail/fipeajdoplbbflhdonaapieficgmekpg?utm_source=item-share-cb"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Add to Chrome
                    </Link>
                    <Link
                      href="#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Website Blocking
                    </Link>
                    <Link
                      href="#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Focus Profiles
                    </Link>
                    <Link
                      href="#features"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      YouTube Cleanup
                    </Link>
                  </nav>
                </div>
                <div>
                  <span className="relative block mb-6 text-sm text-gray-400">
                    Contact
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/contact"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Support
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div>
                <span className="block mb-6 text-sm text-gray-400">
                  Stay In Touch
                </span>
                <p className="block mb-5 text-sm text-gray-400">
                  Subscribe now for exclusive insights and offers!
                </p>
                <form>
                  <div className="flex flex-col items-center gap-2 w-full sm:max-w-64">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full h-12 p-4 text-sm text-white border border-gray-700 rounded-full placeholder:text-center placeholder:text-gray-400 placeholder:text-sm text-center placeholder:font-normal focus:outline-0"
                      required
                    />
                    <button className="w-full px-6 py-3 text-sm font-medium text-white transition rounded-full cursor-pointer bg-primary-500 hover:bg-primary-600">
                      Subscribe Now
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="container relative z-10 px-5 mx-auto sm:px-7">
          <div className="py-5 text-center">
            <p className="text-sm text-gray-500">
              &copy; {getCurrentYear()} YTVoidMode - All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
