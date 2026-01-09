import React from 'react';

const Education = ({ ref }) => {
    return (
        <div>
            <div className='my-12 px-2 lg:px-16'>
                <h1 ref={ref} id="education" className='scroll-mt-32 text-5xl text-center mb-12 font-bold'>Education</h1>

               <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Web Development: Basic Course<span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2016/06-2016/12<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>Malmö University</h4>                 
                </div>
                <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Web Development II, Scripting Languages<span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2016/06-2016/12<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>University of Gävle</h4>                 
                </div>
                <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Computer Engineering GR, Introduction<span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2016/01-2016/06<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>Mid Sweden University</h4>                 
                </div>
                <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Web Development I, Introduction <span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2015/01-2015/06<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>University of Gävle</h4>                 
                </div>

                 <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Web Development: Basic Course<span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2013/08-2014/01<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>Malmö University</h4>                 
                </div>

                <div className='mb-12'>
                    <div className='flex justify-between items-center mb-2'>
                        <h3 className='text-xl lg:text-2xl font-bold'>Bachelor's degree with computer technology as main field<span className='lg:hidden'><br /></span> </h3>
                        <h3 className='hidden lg:block text-2xl font-bold'>2003-2008<br /></h3>                         
                    </div>   
                     <h4 className='text-lg lg:text-xl'>Universitet “Sv.Kliment Ohridski Bitola” Makedonien</h4>                 
                </div>
               
            </div>
        </div>
    );
};

export default Education;