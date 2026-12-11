import React, { useState } from 'react'
import ProfileUpload from './Components/ProfileUpload'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, X, CircleAlert } from 'lucide-react'
import qrCode from '../../../../assets/images/qr-code.svg'

const AddBooks = () => {

    const [publishedDate, setPublishedDate] = useState(new Date());
    const [generateQrCodeModal, setGenerateQrCodeModal] = useState(false);

    const onConfirm = () => {
        setGenerateQrCodeModal(false);
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Book Information</h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Book ID:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Title:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Category:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select category</option>
                            <option value="mathematics">Mathematics</option>
                            <option value="physics">Physics</option>
                            <option value="chemistry">Chemistry</option>
                            <option value="biology">Biology</option>
                            <option value="computer-science">Computer Science</option>
                            <option value="english">English</option>
                            <option value="tamil">Tamil</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Author:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Published Year:</label>
                        <div className='relative'>
                            <DatePicker
                                selected={publishedDate}
                                onChange={(date) => setPublishedDate(date)}
                                dateFormat="dd/MM/yyyy"
                                isClearable
                                className="w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none"
                            />

                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Total Copies:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select total copies</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            <option value="25">25</option>
                            <option value="30">30</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Available Copies:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select available copies</option>
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            <option value="25">25</option>
                            <option value="30">30</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Shelf Location:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select shelf location</option>
                            <option value="A1">A1</option>
                            <option value="A2">A2</option>
                            <option value="A3">A3</option>
                            <option value="B1">B1</option>
                            <option value="B2">B2</option>
                            <option value="B3">B3</option>
                            <option value="C1">C1</option>
                            <option value="C2">C2</option>
                            <option value="C3">C3</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Published Name:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>ISBN Number:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Language:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select language</option>
                            <option value="english">English</option>
                            <option value="tamil">Tamil</option>
                            <option value="hindi">Hindi</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Edition:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='lg:col-span-3 flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Book Image:</label>
                        <ProfileUpload />
                    </div>
                </div>
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'>
                    Discard Changes
                </button>
                <button onClick={() => setGenerateQrCodeModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'>
                    Save Changes
                </button>
            </div>


            <div>
                {generateQrCodeModal && (
                    <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center overflow-y-auto'>
                        <div
                            className="absolute inset-0 bg-black/40"
                            onClick={() => setGenerateQrCodeModal(false)}
                        />

                        <div className="relative z-10 w-full max-w-sm rounded-xl bg-white shadow-lg p-5 py-4">
                            <div className='flex justify-end items-center'>
                                <button onClick={() => setGenerateQrCodeModal(false)} className='hover:text-red-500 cursor-pointer'>
                                    <X />
                                </button>
                            </div>
                            <div className='pt-4 text-center'>
                                <h3 className='text-2xl font-semibold text-[var(--erp-ink)]'>Preview</h3>
                                <p className='text-base text-[var(--erp-ink)] font-medium mt-2'>Your generated QR code for the book</p>

                                <div className='flex justify-center items-center mb-4 shadow-md p-6 rounded-md mt-2'>
                                    <img src={qrCode} alt="QR Code" className='w-56 h-56 object-cover' />
                                </div>

                                <div className='flex gap-x-4 mt-5'>
                                    <button onClick={onConfirm} className='bg-[var(--erp-indigo)] text-white text-sm text-center px-4 py-2.5 rounded-xl border border-[#34C759] hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer w-full'>
                                        Print QR Code
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </section>
    )
}

export default AddBooks