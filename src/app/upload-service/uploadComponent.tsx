'use client'
import React, { useState, useRef } from 'react';

export const EnhancedUploadComponent = () => {
    // Состояние для отслеживания наведения мыши
    const [isHovered, setIsHovered] = useState(false);
    // Состояние для хранения выбранного файла
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    // Состояние для отслеживания процесса загрузки
    const [isUploading, setIsUploading] = useState(false);
    // Состояние для отслеживания drag-and-drop
    const [isDragOver, setIsDragOver] = useState(false);

    // Реф для скрытого input файла
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Обработчик выбора файла
    const handleFileSelect = (file: File) => {
        setSelectedFile(file);
        console.log('Выбранный файл:', file);

        // Имитация процесса загрузки
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
        }, 2000);
    };

    // Обработчик клика по всему компоненту
    const handleContainerClick = () => {
        if (!isUploading && fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    // Обработчик изменения файла через скрытый input
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            handleFileSelect(file);
        }
    };

    // Обработчики drag-and-drop
    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    };

    // Функция для форматирования размера файла
    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Б';
        const k = 1024;
        const sizes = ['Б', 'КБ', 'МБ', 'ГБ'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // Функция для получения типа файла
    const getFileType = (filename: string) => {
        const extension = filename.split('.').pop()?.toLowerCase();
        const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'];
        const documentTypes = ['pdf', 'doc', 'docx', 'txt'];

        if (imageTypes.includes(extension || '')) return 'image';
        if (documentTypes.includes(extension || '')) return 'document';
        return 'file';
    };

    // Функция для получения эмодзи иконки файла
    const getFileIcon = (filename: string) => {
        const type = getFileType(filename);
        switch (type) {
            case 'image': return '🖼️';
            case 'document': return '📄';
            default: return '📁';
        }
    };

    return (
        <div
            className="upload-container"
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '2rem',
                backgroundColor: isDragOver ? '#f0fdf4' : isHovered ? '#ffffff' : '#f8f9fa',
                borderRadius: '16px',
                boxShadow: isDragOver || isHovered
                    ? '0 20px 40px rgba(96, 220, 0, 0.15)'
                    : '0 8px 25px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                maxWidth: '480px',
                margin: '2rem auto',
                border: `2px dashed ${isDragOver ? '#60DC00' : isHovered ? '#60DC00' : 'transparent'}`,
                position: 'relative',
                overflow: 'hidden',
                cursor: isUploading ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleContainerClick}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            {/* Скрытый input для загрузки файлов */}
            <input
                ref={fileInputRef}
                type="file"
                style={{ display: 'none' }}
                onChange={handleInputChange}
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt"
            />

            {/* Анимированный фон */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: isDragOver
                    ? 'linear-gradient(45deg, rgba(96, 220, 0, 0.1), rgba(39, 148, 0, 0.1))'
                    : 'linear-gradient(45deg, rgba(96, 220, 0, 0.05), rgba(39, 148, 0, 0.05))',
                opacity: isDragOver || isHovered ? 1 : 0,
                transition: 'opacity 0.4s ease',
                zIndex: 1
            }} />

            {/* Основной контент */}
            <div style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Иконка загрузки с анимацией */}
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    backgroundColor: isDragOver ? '#f0fdf4' : isHovered ? '#f0fdf4' : '#f8fafc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    border: `3px dashed ${isDragOver ? '#60DC00' : isHovered ? '#60DC00' : '#cbd5e1'}`,
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isDragOver ? 'scale(1.15) rotate(-5deg)' : isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)',
                    position: 'relative'
                }}>
                    {isUploading ? (
                        <div style={{
                            width: '40px',
                            height: '40px',
                            border: '4px solid #e5e7eb',
                            borderTop: '4px solid #60DC00',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }} />
                    ) : (
                        <span style={{
                            fontSize: '3rem',
                            transition: 'transform 0.3s ease',
                            transform: isDragOver ? 'scale(1.3) rotate(10deg)' : isHovered ? 'scale(1.2)' : 'scale(1)'
                        }}>
                            {isDragOver ? '📂' : '📤'}
                        </span>
                    )}
                </div>

                {/* Заголовок с градиентным текстом */}
                <h2 style={{
                    background: isDragOver || isHovered
                        ? 'linear-gradient(135deg, #60DC00, #279400)'
                        : 'transparent',
                    backgroundClip: isDragOver || isHovered ? 'text' : 'unset',
                    WebkitBackgroundClip: isDragOver || isHovered ? 'text' : 'unset',
                    WebkitTextFillColor: isDragOver || isHovered ? 'transparent' : 'unset',
                    color: isDragOver || isHovered ? 'transparent' : '#242424',
                    marginBottom: '0.75rem',
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    lineHeight: '1.2',
                    display: 'block',
                    overflow: 'visible'
                }}>
                    {isUploading ? 'Загрузка файла...' : isDragOver ? 'Отпустите файл здесь' : 'Загрузите ваш файл'}
                </h2>

                {/* Описание */}
                <p style={{
                    color: '#5A7480',
                    marginBottom: '2rem',
                    textAlign: 'center',
                    fontSize: '1rem',
                    lineHeight: '1.5',
                    transition: 'color 0.3s ease'
                }}>
                    Поддерживаемые форматы: JPG, PNG, PDF, DOC<br />
                    <span style={{ fontSize: '0.875rem', color: '#5A7480' }}>
                        Максимальный размер: 10MB
                    </span>
                </p>

                {/* Кнопка загрузки с анимацией (теперь декоративная) */}
                <div style={{
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: isDragOver || isHovered ? 'translateY(-8px) scale(1.05)' : 'translateY(0) scale(1)',
                    marginBottom: '1.5rem',
                    pointerEvents: 'none' // Отключаем события для кнопки, так как теперь весь контейнер кликабельный
                }}>
                    <div
                        style={{
                            padding: '16px 32px',
                            background: isUploading
                                ? 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'
                                : isDragOver
                                    ? 'linear-gradient(135deg, #279400 0%, #1a5f00 100%)'
                                    : isHovered
                                        ? 'linear-gradient(135deg, #60DC00 0%, #279400 100%)'
                                        : 'linear-gradient(135deg, #7de600 0%, #279400 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            transition: 'all 0.3s ease',
                            boxShadow: (isDragOver || isHovered) && !isUploading
                                ? '0 15px 25px rgba(96, 220, 0, 0.4)'
                                : '0 8px 15px rgba(96, 220, 0, 0.2)',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        {isUploading ? 'Загружается...' : isDragOver ? 'Отпустите файл' : 'Выбрать файл'}
                    </div>
                </div>

                {/* Информация о выбранном файле */}
                {selectedFile && (
                    <div style={{
                        marginTop: '1rem',
                        padding: '1.5rem',
                        backgroundColor: '#F4F4F6',
                        borderRadius: '12px',
                        width: '100%',
                        textAlign: 'left',
                        border: '1px solid rgba(36,36,36,.2)',
                        transition: 'all 0.3s ease',
                        transform: 'scale(0.98)',
                        animation: 'fadeInUp 0.5s ease forwards'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '2rem', marginRight: '0.75rem' }}>
                                {getFileIcon(selectedFile.name)}
                            </span>
                            <h3 style={{
                                margin: 0,
                                color: '#242424',
                                fontSize: '1.2rem',
                                fontWeight: '600'
                            }}>
                                Выбранный файл
                            </h3>
                        </div>

                        <div style={{ display: 'grid', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#5A7480', fontWeight: '500' }}>Имя:</span>
                                <span style={{ color: '#242424', fontWeight: '600' }}>{selectedFile.name}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#5A7480', fontWeight: '500' }}>Размер:</span>
                                <span style={{ color: '#242424', fontWeight: '600' }}>{formatFileSize(selectedFile.size)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#5A7480', fontWeight: '500' }}>Тип:</span>
                                <span style={{ color: '#242424', fontWeight: '600' }}>{selectedFile.type || 'Неизвестно'}</span>
                            </div>
                        </div>

                        {/* Прогресс бар при загрузке */}
                        {isUploading && (
                            <div style={{
                                marginTop: '1rem',
                                height: '6px',
                                backgroundColor: '#E0E0E0',
                                borderRadius: '3px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '100%',
                                    background: 'linear-gradient(90deg, #60DC00, #279400)',
                                    borderRadius: '3px',
                                    animation: 'progressBar 2s ease-in-out'
                                }} />
                            </div>
                        )}
                    </div>
                )}

                {/* Подсказка */}
                <p style={{
                    marginTop: '1.5rem',
                    color: '#5A7480',
                    fontSize: '0.875rem',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    opacity: isDragOver || isHovered ? 0.8 : 1,
                    transition: 'opacity 0.3s ease'
                }}>
                    💡 Перетащите файл сюда или нажмите в любом месте для выбора
                </p>
            </div>

            {/* CSS анимации в стиле */}
            <style jsx>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                @keyframes progressBar {
                    0% { width: 0; }
                    100% { width: 100%; }
                }
            `}</style>
        </div>
    );
};
