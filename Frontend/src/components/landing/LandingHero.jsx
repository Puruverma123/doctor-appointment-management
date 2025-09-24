import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'
import { healthcareCategories } from '@/lib/constants'

const LandingHero = () => {

    function handleCategory(category_title) {
        console.log("clicked")
    }

    return (
        <div className='py-20 px-4 bg-gradient-to-b from-blue-50 bg-white'>

            <div className='container mx-auto  text-center'>
                <h1 className='text-5xl md:text-6xl font-bold text-blue-900 leading-tight mb-6'>
                    The place where <br />
                    <span className='text-blue-900'>
                        doctors listen - to you
                    </span>
                </h1>
                <p1 className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto ">
                    Online primary care that's affordable with or without insurance.<br /> Quality healthCare, accessible anytime,anywhere
                </p1>
                <div className='flex  flex-col sm:flex-row gap-4 justify-center mt-8'>
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-full px-8 py-3">
                        Book a Video Visit
                    </Button>
                    <Link href="/login/doctor">
                        <Button size="lg" variant="outline" className="w-full border-blue-700  hover:bg-blue-50 rounded-full px-8 py-3">
                            Login As a Doctor
                        </Button>
                    </Link>

                </div>

                {/* healthCare Ctaegories */}
                <div className='py-6'>
                    <div className='container mx-auto px-4 '>
                        <div className='flex justify-center items-center overflow-x-auto gap-6 pb-2 scrollbar-hide mx-auto'>
                            {
                                healthcareCategories.map((item, idx) => (
                                    <Button key={item.id} onClick={() => handleCategory(item.title)} className="flex flex-col items-center min-w-[100px] group transition-transform">
                                        <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-xl transition-all duration-200`}>
                                            <svg className='h-6 w-6 text-white' fill='currentColor' viewBox='0 0 24 24' >
                                                <path d={item.icon} />
                                            </svg>
                                        </div>
                                    </Button>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingHero