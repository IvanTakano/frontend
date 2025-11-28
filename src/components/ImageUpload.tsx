"use client";

import { useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
    onImageUploaded: (url: string) => void;
    currentImage?: string;
}

export default function ImageUpload({ onImageUploaded, currentImage }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string | null>(currentImage || null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        await uploadFile(file);
    };

    const uploadFile = async (file: File) => {
        setError(null);
        setUploading(true);

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload to server
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Upload failed');
            }

            onImageUploaded(data.imageUrl);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to upload image');
            setPreview(null);
        } finally {
            setUploading(false);
        }
    };

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            await uploadFile(file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const removeImage = () => {
        setPreview(null);
        onImageUploaded('');
    };

    return (
        <div>
            {preview ? (
                <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                    <img
                        src={preview}
                        alt="Preview"
                        style={{
                            width: '100%',
                            height: 'auto',
                            borderRadius: '8px',
                            border: '1px solid #ddd'
                        }}
                    />
                    <button
                        type="button"
                        onClick={removeImage}
                        style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}
                    >
                        <X size={18} />
                    </button>
                </div>
            ) : (
                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    style={{
                        border: '2px dashed #ddd',
                        borderRadius: '8px',
                        padding: '2rem',
                        textAlign: 'center',
                        cursor: 'pointer',
                        backgroundColor: uploading ? '#f9f9f9' : 'transparent',
                        transition: 'all 0.2s'
                    }}
                >
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        id="image-upload"
                        disabled={uploading}
                    />
                    <label htmlFor="image-upload" style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                            {uploading ? (
                                <>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        border: '3px solid #f0f0f0',
                                        borderTop: '3px solid var(--foreground)',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite'
                                    }} />
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Enviando...</p>
                                </>
                            ) : (
                                <>
                                    <Upload size={40} color="#999" />
                                    <div>
                                        <p style={{ fontWeight: 500, marginBottom: '0.5rem' }}>Clique para fazer upload</p>
                                        <p style={{ fontSize: '0.85rem', color: '#666' }}>ou arraste e solte a imagem aqui</p>
                                        <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.5rem' }}>
                                            PNG, JPG ou WebP (máx. 5MB)
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </label>
                </div>
            )}

            {error && (
                <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                    {error}
                </p>
            )}

            <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
