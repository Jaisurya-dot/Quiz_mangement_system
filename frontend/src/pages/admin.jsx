import React from 'react'
import CreateExam from '../component/createExam'
import ExamRoom from '../component/exam'

const Admin = () => {
    return (
        <div className='relative bg-gray-100 p-2 w-full overflow-auto'>
            <CreateExam />
            





            <div className=' w-full h-full mt-7'>
                <ExamRoom />
            </div>
        </div>
    )
}

export default Admin
