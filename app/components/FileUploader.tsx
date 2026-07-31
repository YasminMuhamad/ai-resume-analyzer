import React from 'react'
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { formatSize } from '~/lib/formatSize';

interface FileUploaderProps {
    file?: File | null;
    onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({ file, onFileSelect } : FileUploaderProps) => {

const onDrop = useCallback((acceptedFiles: File[]) => {
    // Handle the dropped files here
    // console.log(acceptedFiles);
    const file = acceptedFiles[0] || null;
    onFileSelect?.(file)

  }, [onFileSelect]);

const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({ 
    onDrop,
    multiple: false,
    accept: {'application/pdf': ['.pdf']},
    maxSize: 20 * 1024 * 1024, // 20 MB
 });

//  const file = acceptedFiles[0] || null;

  return (
    <div className='w-full gradient-border'>
        {/* <div {...getRootProps()} className='w-full h-32 flex items-center justify-center border-2 border-dashed border-gray-400 rounded-lg cursor-pointer'></div> */}
        <div {...getRootProps()}>
            <input {...getInputProps()} />
            {/* {isDragActive ? (
                <p>Drop the files here ...</p>
            ) : (
                <p>Drag 'n' drop some files here, or click to select files</p>
            )} */}
            <div className="space-y-4 cursor-pointer">
                
                {file? (
                    <div className="uploader-selected-file" onClick={(e) => {e.stopPropagation()}}>
                        <img src="/images/pdf.png" alt="pdf" className="size-10" />
                        <div className="flex items-center space-x-3">
                            <div>
                                <p className="text-sm font-medium text-gray-700 truncate max-w-xs">
                                {file.name}
                                </p>
                                <p className="text-lg text-gray-500">
                                    {formatSize(file.size)}
                                </p>
                            </div>
                        </div>
                        <button className="p-2 cursor-pointer" onClick={(e) => {
                            e.stopPropagation();
                            onFileSelect?.(null); 
                            // console.log('Remove file'); console.log(acceptedFiles)
                            }}>
                            <img src="/icons/cross.svg" alt="remove" className="w-4 h-4"></img>
                        </button>
                    </div>
                    
                ) : (
                    <div>
                        <div className="mx-auto w-16 h-16 flex items-center justify-center mb-2">
                            <img src="/icons/info.svg" alt="upload" className="size-20" />
                        </div>
                        <p className="text-lg text-gray-500">
                            <span className="font-semibold">
                                Click to upload or drag and drop your resume here. <br />
                            </span>
                        </p>
                        <p className="text-lg text-gray-500">
                                PDF (max 20 MB)
                        </p>
                    </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default FileUploader