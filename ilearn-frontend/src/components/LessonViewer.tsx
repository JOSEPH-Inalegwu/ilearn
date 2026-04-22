import { useState } from "react";
import { X, CheckCircle, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface LessonViewerProps {
    lesson: any;
    onClose: () => void;
    onComplete: () => void;
}

export const LessonViewer = ({ lesson, onClose, onComplete }: LessonViewerProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = lesson.content ? JSON.parse(lesson.content) : [];
    const totalSlides = slides.length || 1;

    const handleNext = () => {
        if (currentSlide < totalSlides - 1) {
            setCurrentSlide(prev => prev + 1);
        } else {
            onComplete();
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
            <header className="h-14 flex items-center justify-between px-4 lg:px-6 bg-[#f8f9fc] border-b border-slate-200">
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                        <X size={18} className="text-slate-500" />
                    </button>
                    <div className="h-6 w-px bg-slate-200" />
                    <div>
                        <div className="text-sm font-semibold text-slate-900">{lesson.title}</div>
                        <div className="text-xs text-slate-500">Lesson {currentSlide + 1} of {totalSlides}</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-2 mr-2">
                        <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }} />
                        </div>
                        <span className="text-xs text-slate-500">{Math.round(((currentSlide + 1) / totalSlides) * 100)}%</span>
                    </div>
                    <button
                        onClick={onComplete}
                        className="px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-2"
                    >
                        <CheckCircle size={16} />
                        Mark Complete
                    </button>
                </div>
            </header>

            <div className="flex-1 flex items-center justify-center p-6 overflow-hidden">
                <div className="max-w-4xl w-full h-full flex flex-col">
                    {lesson.type === 'video' ? (
                        <div className="flex-1 bg-slate-900 rounded-2xl flex items-center justify-center relative overflow-hidden">
                            <div className="text-white text-center">
                                <Play size={48} className="mx-auto mb-4 opacity-50" />
                                <p className="text-slate-400">Video content would play here</p>
                            </div>
                            <button className="absolute inset-0 flex items-center justify-center hover:bg-white/5 transition-colors">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors">
                                    <Play size={28} className="text-white ml-1" fill="currentColor" />
                                </div>
                            </button>
                        </div>
                    ) : (
                        <div className="flex-1 bg-[#f8f9fc] rounded-2xl p-8 lg:p-12 overflow-y-auto">
                            <div className="prose prose-slate max-w-none">
                                <h2 className="text-2xl font-bold text-slate-900 mb-4">{lesson.title}</h2>
                                <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                    {slides[currentSlide]?.text || lesson.description || 'No content available for this lesson.'}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <footer className="h-16 flex items-center justify-between px-4 lg:px-6 bg-[#f8f9fc] border-t border-slate-200">
                <button
                    onClick={handlePrev}
                    disabled={currentSlide === 0}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronLeft size={18} />
                    Previous
                </button>
                <div className="flex items-center gap-1">
                    {Array.from({ length: totalSlides }).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentSlide ? 'bg-blue-600' : i < currentSlide ? 'bg-blue-400' : 'bg-slate-300'}`} />
                    ))}
                </div>
                <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                >
                    {currentSlide < totalSlides - 1 ? 'Next' : 'Complete'}
                    <ChevronRight size={16} />
                </button>
            </footer>
        </div>
    );
};