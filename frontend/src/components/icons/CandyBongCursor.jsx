import { useEffect, useRef, useState } from 'react';
import './CandyBongCursor.css';

const TRAIL_LENGTH = 18;
const BASE_WIDTH = 14;

const CandyBongCursor = () => {
    const cursorRef = useRef(null);
    const canvasRef = useRef(null);
    const mousePosRef = useRef({ x: -100, y: -100 });
    const trailRef = useRef([]);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Jangan jalankan di perangkat layar sentuh (HP/Tablet)
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const handleMouseMove = (e) => {
            setIsVisible(true);
            mousePosRef.current = { x: e.clientX, y: e.clientY };

            // Inisialisasi titik trail saat pertama kali muncul agar tidak melompat dari (-100, -100)
            if (trailRef.current.length === 0) {
                trailRef.current = Array.from({ length: TRAIL_LENGTH }, () => ({
                    x: e.clientX,
                    y: e.clientY,
                }));
            }

            // Menggeser kursor utama menggunakan GPU transform (offset -15px agar center tepat di ujung klik)
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${e.clientX - 15}px, ${e.clientY - 15}px, 0)`;
            }

            // Deteksi hover pada tombol, link, atau elemen interaktif
            const target = e.target;
            const isClickable =
                target.closest('a') ||
                target.closest('button') ||
                target.closest('[role="button"]') ||
                window.getComputedStyle(target).cursor === 'pointer';

            setIsHovering(Boolean(isClickable));
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
            trailRef.current = [];
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const renderTrail = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            const points = trailRef.current;
            if (isVisible && points.length > 1) {
                // Fisika lentur (liquid lerp): kepala mengikuti mouse, tiap segmen mengikuti segmen di depannya
                points[0].x += (mousePosRef.current.x - points[0].x) * 0.45;
                points[0].y += (mousePosRef.current.y - points[0].y) * 0.45;

                for (let i = 1; i < points.length; i++) {
                    points[i].x += (points[i - 1].x - points[i].x) * 0.38;
                    points[i].y += (points[i - 1].y - points[i].y) * 0.38;
                }

                // Gambar segmen dari ekor ke kepala dengan ketebalan & opacity meruncing
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                for (let i = points.length - 1; i > 0; i--) {
                    const p1 = points[i];
                    const p2 = points[i - 1];
                    const progress = 1 - i / points.length; // 0 di ekor -> 1 di kepala

                    ctx.beginPath();
                    if (i < points.length - 1) {
                        const midX = (p1.x + p2.x) / 2;
                        const midY = (p1.y + p2.y) / 2;
                        ctx.moveTo(p1.x, p1.y);
                        ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
                    } else {
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                    }

                    const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
                    grad.addColorStop(0, `rgba(252, 200, 155, ${progress * 0.45})`); // Apricot #FCC89B
                    grad.addColorStop(1, `rgba(255, 95, 162, ${progress * 0.85})`);  // Neon Magenta #FF5FA2

                    ctx.strokeStyle = grad;
                    ctx.lineWidth = Math.max(0.5, BASE_WIDTH * Math.pow(progress, 1.35));
                    ctx.shadowColor = 'rgba(255, 95, 162, 0.55)';
                    ctx.shadowBlur = 12 * progress;
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(renderTrail);
        };

        animationFrameId = requestAnimationFrame(renderTrail);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, [isVisible]);

    return (
        <>
            <canvas
                ref={canvasRef}
                className={`candybong-trail-canvas ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden="true"
            />
            {isVisible && (
                <div
                    ref={cursorRef}
                    className={`candybong-cursor-wrapper ${isHovering ? 'is-hovering' : ''}`}
                >
                    <div className="candybong-ring">
                        <div className="candybong-inner-core" />
                    </div>
                </div>
            )}
        </>
    );
};

export default CandyBongCursor;
