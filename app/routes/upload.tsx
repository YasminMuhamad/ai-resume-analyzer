import React, { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';
import FileUploader from '~/components/FileUploader'
import Navbar from '~/components/Navbar'
import { prepareInstructions } from '~/constants';
import { convertPdfToImage } from '~/lib/pdf2image';
import { usePuterStore } from '~/lib/putur';
import { generateUUID } from '~/lib/utils';

const upload = () => {
    const { auth, fs, ai, kv } = usePuterStore();
    const navigate = useNavigate();
    const [ isProcessing, setIsProcessing ] = useState(false)
    const [ statusText, setStatusText ] = useState('')
    const [ file, setFile ] = useState<File | null>(null)
    const handleFileSelect = (file: File | null) => {
        setFile(file)
    }

    const handleAnalyze = async ({ companyName, jobTitle, jobDescription, file }: { companyName: string; jobTitle: string; jobDescription: string; file: File }) => {
        setIsProcessing(true);
        setStatusText('Uploading your resume...');
        
        const uploadedFile = await fs.upload([file]);
        if(!uploadedFile) return setStatusText('Failed to upload file. Please try again.');

        setStatusText('Converting PDF to image...');
        const imageFile = await convertPdfToImage(file);
        if(!imageFile.file) return setStatusText('Failed to convert PDF to image. Please try again.');

        setStatusText('Uploading the image...');
        const uploadedImage = await fs.upload([imageFile.file]);
        if(!uploadedImage) return setStatusText('Failed to upload image. Please try again.');

        setStatusText('Preparing data...');

        const uuid = generateUUID();
        const data = {
            companyName,
            jobTitle,
            jobDescription,
            resumePath: uploadedFile.path,
            imagePath: uploadedImage.path,
            feedback: ''
        }
        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText('Analyzing your resume...');
        const feedback = await ai.feedback(
            uploadedFile.path,
            prepareInstructions({ jobTitle, jobDescription })
        );
        
        if(!feedback) return setStatusText('Failed to analyze resume. Please try again.');
        

        const feedbackText = typeof feedback.message.content === 'string'
            ? feedback.message.content
            : feedback.message.content[0].text;
        
        data.feedback = JSON.parse(feedbackText);
        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText('Analysis complete! Redirecting...');
        // navigate(`/feedback/${uuid}`);
        console.log(data);

        navigate(`/resume/${uuid}`);
    }
        
        


    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget.closest('form');
        if (!form) return;
        const formData = new FormData(form);
        const companyName = formData.get('company-name') as string;
        const jobTitle = formData.get('job-title') as string;
        const jobDescription = formData.get('job-description') as string;
        
        // if (!file) return;

        if (!companyName || !jobTitle || !jobDescription || !file) {
            alert('Please fill in all fields and upload a resume.');
            return;
        }

        handleAnalyze({ companyName, jobTitle, jobDescription, file });
        // console.log('Company Name:', companyName);
        // console.log('Job Title:', jobTitle);
        // console.log('Job Description:', jobDescription);
        // console.log('Selected File:', file);
        // setisProcessing(true)
        // setstatusText('Processing your resume...')
    }

    return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover ">
    <Navbar />

    <section className="main-section">
        <div className="page-heading py-16">
            <h1>Smart feedback for your dream job</h1>
            {isProcessing ? (
                <>
                    <h2>{statusText}</h2>
                    <img src="/images/resume-scan.gif" alt="Loading..." className="w-full" />  
                </>
                
            ) : (
                <h2>Drop your resume for an ATS score and improvement tips.</h2>
            )}
            {!isProcessing ? (
                <form onSubmit={handleSubmit} id="upload-form" className="flex flex-col gap-4 mt-8">
                    <div className="form-div">
                        <label htmlFor="company-name">Company Name</label>
                        <input type="text" id="company-name" name="company-name" />
                    </div>
                    <div className="form-div">
                        <label htmlFor="job-title">Job Title</label>
                        <input type="text" id="job-title" name="job-title" />
                    </div>
                    <div className="form-div">
                        <label htmlFor="job-description">Job Description</label>
                        <textarea rows={5} id="job-description" name="job-description" />
                    </div>
                    <div className="form-div">
                        <label htmlFor="uploader">Upload Resume</label>
                        {/* <FileUploader onFileSelect={handleFileSelect} /> */}
                        <FileUploader file={file} onFileSelect={handleFileSelect} />
                    </div>

                    {/* <input type="file" accept=".pdf,.doc,.docx" /> */}
                    <button className="primary-button" type="submit">Analyze Resume</button>
                </form>
            ) : (
                <></>
            )}
        </div>
    </section>
    </main>
  )
}

export default upload