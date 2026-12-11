import React from 'react'
import UploadDocuments from './Components/UploadDocuments'

const VehicleDocuments = () => (
    <section className='space-y-6'>
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 md:p-6'>
            <div className='mb-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>
                    Documents Upload
                    {' '}
                    <span className='text-sm font-normal text-[var(--erp-slate)]'>
                        — Upload the document file as image or Pdf with high resolution. Max file Size 2Mb
                    </span>
                </h2>
            </div>

            <UploadDocuments />
        </div>
    </section>
)

export default VehicleDocuments
