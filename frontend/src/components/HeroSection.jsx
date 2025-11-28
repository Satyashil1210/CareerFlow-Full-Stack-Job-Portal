import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center bg-gradient-to-br from-gray-50 to-white py-16'>
            <div className='max-w-6xl mx-auto flex flex-col items-center gap-6 px-4'>

                {/* Badge */}
                <span className='px-5 py-2 rounded-full bg-orange-100 text-[#F83002] font-semibold text-sm tracking-wide shadow-sm'>
                    India’s Smart Job Search Platform
                </span>

                {/* Main Heading */}
                <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight'>
                    Search, Apply & Build Your <br />
                    <span className='text-[#6A38C2]'>Dream Career</span>
                </h1>

                {/* Description */}
                <p className='text-gray-600 max-w-2xl text-base sm:text-lg'>
                    Discover thousands of verified opportunities from trusted companies. 
                    Apply easily, track your progress, and take the next step towards your professional success.
                </p>

                {/* Search Box */}
                <div className='flex w-full sm:w-[70%] lg:w-[45%] shadow-md border border-gray-200 rounded-full items-center bg-white overflow-hidden'>
                    <input
                        type="text"
                        placeholder='Search by job title, company or location...'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full px-5 py-3 text-sm sm:text-base'

                    />
                    <Button 
                        onClick={searchJobHandler} 
                        className="rounded-none rounded-r-full bg-[#6A38C2] hover:bg-[#5b30a6] px-6">
                        <Search className='h-5 w-5' />
                    </Button>
                </div>

                {/* Extra Text */}
                <p className='text-xs text-gray-400'>
                    Trusted by students and professionals across India
                </p>

            </div>
        </div>
    )
}

export default HeroSection;
