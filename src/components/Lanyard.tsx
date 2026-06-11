/* eslint-disable react/no-unknown-property */
import { useEffect, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
    CuboidCollider,
    Physics,
    RigidBody,
    useRopeJoint,
} from '@react-three/rapier';
import * as THREE from 'three';

// ─── Types ────────────────────────────────────────────────────────────────────

interface LanyardProps {
    position?: [number, number, number];
    gravity?: [number, number, number];
    fov?: number;
    transparent?: boolean;
    className?: string;
}

// ─── Draw the card onto a canvas (returns a CanvasTexture) ───────────────────

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function drawCard(ctx: CanvasRenderingContext2D, W: number, H: number, photo?: HTMLImageElement, hoverProgress: number = 0) {
    ctx.clearRect(0, 0, W, H);

    // ── Background ──────────────────────────────────────────────────────────
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#0a091c'); // very dark navy/black
    bgGrad.addColorStop(0.5, '#0e0c29');
    bgGrad.addColorStop(1, '#070614');
    ctx.fillStyle = bgGrad;
    roundRect(ctx, 0, 0, W, H, 32);
    ctx.fill();

    // ── Neon Gradient Border ───────────────────────────────────────────
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    borderGrad.addColorStop(0, 'rgba(168, 85, 247, 0.7)'); // purple
    borderGrad.addColorStop(0.5, 'rgba(99, 102, 241, 0.7)'); // indigo
    borderGrad.addColorStop(1, 'rgba(6, 182, 212, 0.7)'); // cyan
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 6;
    roundRect(ctx, 3, 3, W - 6, H - 6, 32);
    ctx.stroke();

    // ── Glow blobs ───────────────────────────────────────────────────────
    const blobGrad = ctx.createRadialGradient(W * 0.82, H * 0.12, 0, W * 0.82, H * 0.12, W * 0.65);
    blobGrad.addColorStop(0, `rgba(168, 85, 247, ${0.22 + hoverProgress * 0.1})`); // dimmed purple glow
    blobGrad.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = blobGrad; ctx.fillRect(0, 0, W, H);

    const blobGrad2 = ctx.createRadialGradient(W * 0.15, H * 0.9, 0, W * 0.15, H * 0.9, W * 0.6);
    blobGrad2.addColorStop(0, `rgba(6, 182, 212, ${0.18 + hoverProgress * 0.08})`); // dimmed cyan glow
    blobGrad2.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = blobGrad2;
    ctx.fillRect(0, 0, W, H);

    // ── Top gradient bar ────────────────────────────────────────────────────
    const topGrad = ctx.createLinearGradient(0, 0, W, 0);
    topGrad.addColorStop(0, '#a855f7');
    topGrad.addColorStop(0.5, '#6366f1');
    topGrad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = topGrad;
    roundRect(ctx, 0, 0, W, 10, 0);
    ctx.fill();

    // ── Lanyard hole ────────────────────────────────────────────────────────
    const holeX = W / 2, holeY = 50, holeR = 18;
    ctx.fillStyle = '#0a0a1e';
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.fill();
    const holeRingGrad = ctx.createLinearGradient(holeX - holeR, holeY - holeR, holeX + holeR, holeY + holeR);
    holeRingGrad.addColorStop(0, '#c4b5fd'); holeRingGrad.addColorStop(1, '#818cf8');
    ctx.strokeStyle = holeRingGrad; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.stroke();

    // ── Badge ───────────────────────────────────────────────────────────────
    const badgeW = 260, badgeH = 32, badgeX = W / 2 - badgeW / 2, badgeY = 82;
    const badgeGrad = ctx.createLinearGradient(badgeX, 0, badgeX + badgeW, 0);
    badgeGrad.addColorStop(0, 'rgba(168,85,247,0.8)'); badgeGrad.addColorStop(1, 'rgba(99,102,241,0.8)');
    ctx.fillStyle = badgeGrad; roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 16); ctx.fill();
    ctx.strokeStyle = 'rgba(216,180,254,1.0)'; ctx.lineWidth = 1.5;
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 16); ctx.stroke();
    
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.5;
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 12px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#080820';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.strokeText('AI DEVELOPER  •  AGENT ARCHITECT', W / 2, badgeY + badgeH / 2);
    ctx.fillText('AI DEVELOPER  •  AGENT ARCHITECT', W / 2, badgeY + badgeH / 2);
    ctx.restore();

    // ── Photo ────────────────────────────────────────────────────────────────
    const photoX = W / 2, photoY = 240, photoR = 100;
    const ringGrad = ctx.createLinearGradient(photoX - photoR, photoY - photoR, photoX + photoR, photoY + photoR);
    ringGrad.addColorStop(0, '#a855f7'); ringGrad.addColorStop(0.5, '#6366f1'); ringGrad.addColorStop(1, '#06b6d4');
    
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.strokeStyle = ringGrad; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(photoX, photoY, photoR + 6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    if (photo) {
        ctx.save();
        ctx.beginPath(); ctx.arc(photoX, photoY, photoR, 0, Math.PI * 2); ctx.clip();
        const size = photoR * 2, aspect = photo.width / photo.height;
        let sw = size, sh = size;
        if (aspect > 1) sw = size * aspect; else sh = size / aspect;
        ctx.filter = 'brightness(1.15) contrast(1.1)'; // slightly improved brightness & contrast
        ctx.drawImage(photo, photoX - sw / 2, photoY - sh / 2, sw, sh);
        ctx.filter = 'none'; ctx.restore();
    } else {
        const fg = ctx.createRadialGradient(photoX, photoY - photoR * 0.3, 0, photoX, photoY, photoR);
        fg.addColorStop(0, '#c084fc'); fg.addColorStop(1, '#6366f1');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(photoX, photoY, photoR, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 44px Arial, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('YO', photoX, photoY);
    }

    // ── Name ─────────────────────────────────────────────────────────────────
    ctx.save();
    // Use dark shadow for outline contrast
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 44px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    
    // Draw thick dark outline for crisp text contrast
    ctx.strokeStyle = '#080820';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    
    ctx.strokeText('YASHVARDHAN', W / 2, 384);
    ctx.fillText('YASHVARDHAN', W / 2, 384);
    
    ctx.strokeText('OJHA', W / 2, 430);
    ctx.fillText('OJHA', W / 2, 430);
    ctx.restore();

    // ── Divider ──────────────────────────────────────────────────────────────
    const divGrad = ctx.createLinearGradient(W / 2 - 120, 0, W / 2 + 120, 0);
    divGrad.addColorStop(0, 'transparent'); divGrad.addColorStop(0.3, '#a855f7');
    divGrad.addColorStop(0.7, '#06b6d4'); divGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = divGrad; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W / 2 - 120, 448); ctx.lineTo(W / 2 + 120, 448); ctx.stroke();

    // ── Role ─────────────────────────────────────────────────────────────────
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#a5d8ff'; // slightly brighter/cleaner light blue
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    
    ctx.strokeStyle = '#080820';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeText('AI DEVELOPER  •  AGENTIC AI', W / 2, 468);
    ctx.fillText('AI DEVELOPER  •  AGENTIC AI', W / 2, 468);
    ctx.restore();

    // ── Info rows ────────────────────────────────────────────────────────────
    const infoData = [
        { icon: '🎓', label: 'MMMUT, Gorakhpur' },
        { icon: '💻', label: 'B.Tech CSE' },
        { icon: '📅', label: 'Class of 2027' },
    ];
    const rowH = 46, rowStartY = 480, rowPad = 7;
    infoData.forEach((item, i) => {
        const ry = rowStartY + i * (rowH + rowPad);
        const rx = 30, rw = W - 60;
        const rBg = ctx.createLinearGradient(rx, ry, rx + rw, ry);
        rBg.addColorStop(0, 'rgba(168, 85, 247, 0.25)'); // glowing background gradient
        rBg.addColorStop(1, 'rgba(6, 182, 212, 0.15)');
        ctx.fillStyle = rBg; roundRect(ctx, rx, ry, rw, rowH, 10); ctx.fill();
        ctx.strokeStyle = 'rgba(196, 181, 253, 0.8)'; ctx.lineWidth = 1.5;
        roundRect(ctx, rx, ry, rw, rowH, 10); ctx.stroke();
        
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1.5;
        ctx.font = '18px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(item.icon, rx + 12, ry + rowH / 2);
        
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px Arial, sans-serif';
        ctx.strokeStyle = '#080820';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.strokeText(item.label, rx + 40, ry + rowH / 2);
        ctx.fillText(item.label, rx + 40, ry + rowH / 2);
        ctx.restore();
    });

    // ── Bottom bar ────────────────────────────────────────────────────────────
    const botGrad = ctx.createLinearGradient(0, 0, W, 0);
    botGrad.addColorStop(0, '#a855f7'); botGrad.addColorStop(0.5, '#6366f1');
    botGrad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = botGrad; roundRect(ctx, 0, H - 8, W, 8, 0); ctx.fill();
}

function makeCardTexture(photo?: HTMLImageElement, hoverProgress: number = 0): THREE.CanvasTexture {
    const W = 512, H = 720;  // 512×720 — keeps fonts proportional to 3D mesh
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    drawCard(ctx, W, H, photo, hoverProgress);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;  // prevents mipmap blur
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;          // no mipmaps = no blur
    tex.anisotropy = 16;
    tex.needsUpdate = true;
    return tex;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Lanyard({
    position = [0, 0, 30],
    gravity = [0, -40, 0],
    fov = 20,
    transparent = true,
    className = '',
}: LanyardProps) {
    const [isMobile, setIsMobile] = useState<boolean>(
        () => typeof window !== 'undefined' && window.innerWidth < 768
    );

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    return (
        <div className={`relative z-0 w-full h-full flex justify-center items-center ${className}`}>
            <Canvas
                camera={{ position, fov }}
                dpr={[1, isMobile ? 1.5 : 2.5]}
                gl={{ alpha: transparent, antialias: true }}
                onCreated={({ gl }) =>
                    gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)
                }
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 10]} intensity={1.2} />
                <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
                    <Band isMobile={isMobile} />
                </Physics>
                <Environment blur={0}>
                    <Lightformer intensity={0.3} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.4} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.4} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.5} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
                </Environment>
            </Canvas>
        </div>
    );
}

// ─── Band ─────────────────────────────────────────────────────────────────────

interface BandProps { maxSpeed?: number; minSpeed?: number; isMobile?: boolean; }

function Band({ isMobile = false }: BandProps) {
    const bandMesh = useRef<THREE.Mesh>(null);
    const fixed = useRef<any>(null);
    const card = useRef<any>(null);

    const vec = useMemo(() => new THREE.Vector3(), []);
    const dir = useMemo(() => new THREE.Vector3(), []);

    const segmentProps: any = {
        canSleep: true,
        colliders: false,
        angularDamping: 4,
        linearDamping: 4,
    };

    // ── Card material with photo ─────────────────────────────────────────────
    const [cardMat] = useState(() =>
        new THREE.MeshStandardMaterial({
            map: makeCardTexture(), // render immediately with fallback
            roughness: 0.35,
            metalness: 0.05,
            envMapIntensity: 0.7,
        })
    );

    // ── Static geometry & materials ──────────────────────────────────────────
    const { cardGeo, clipGeo, clampGeo, metalMat, bandMat } = useMemo(() => ({
        cardGeo: new THREE.BoxGeometry(0.8, 1.125, 0.01),
        clipGeo: new THREE.BoxGeometry(0.15, 0.3, 0.05),
        clampGeo: new THREE.BoxGeometry(0.15, 0.3, 0.05),
        metalMat: new THREE.MeshStandardMaterial({ color: '#b8a0e0', roughness: 0.2, metalness: 0.9 }),
        bandMat: new THREE.MeshStandardMaterial({ color: '#7c3aed', roughness: 0.5, metalness: 0.15, side: THREE.DoubleSide }),
    }), []);

    // ── Rope curve ───────────────────────────────────────────────────────────
    const curve = useMemo(() => new THREE.CatmullRomCurve3([
        new THREE.Vector3(), new THREE.Vector3(),
        new THREE.Vector3(), new THREE.Vector3(),
    ]), []);

    const [dragged, drag] = useState<false | THREE.Vector3>(false);
    const [hovered, hover] = useState(false);
    const [hoverProgress, setHoverProgress] = useState(0);
    const [loadedPhoto, setLoadedPhoto] = useState<HTMLImageElement | null>(null);

    // Use rope joint with longer distance for visible rope
    useRopeJoint(fixed, card, [[0, -0.12, 0], [0, 0.5625, 0], 0.8]);

    useEffect(() => {
        if (hovered) {
            document.body.style.cursor = dragged ? 'grabbing' : 'grab';
            return () => { document.body.style.cursor = 'auto'; };
        }
    }, [hovered, dragged]);

    // Load photo async
    useEffect(() => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = '/yash.jpg';
        img.onload = () => {
            setLoadedPhoto(img);
            if (cardMat.map) cardMat.map.dispose();
            cardMat.map = makeCardTexture(img, 0);
            cardMat.map.needsUpdate = true;
            cardMat.needsUpdate = true;
        };
    }, [cardMat]);

    // Animate hover progress
    useFrame((state, delta) => {
        // Smooth hover animation
        const targetProgress = hovered ? 1 : 0;
        const newProgress = THREE.MathUtils.lerp(hoverProgress, targetProgress, delta * 3);

        if (Math.abs(newProgress - hoverProgress) > 0.01) {
            setHoverProgress(newProgress);

            // Update texture with new hover progress
            if (loadedPhoto) {
                if (cardMat.map) cardMat.map.dispose();
                cardMat.map = makeCardTexture(loadedPhoto, newProgress);
                cardMat.map.needsUpdate = true;
                cardMat.needsUpdate = true;
            }
        }
        if (dragged && typeof dragged !== 'boolean') {
            vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
            dir.copy(vec).sub(state.camera.position).normalize();
            vec.add(dir.multiplyScalar(state.camera.position.length()));
            card.current?.wakeUp();
            card.current?.setNextKinematicTranslation({
                x: vec.x - (dragged as THREE.Vector3).x,
                y: vec.y - (dragged as THREE.Vector3).y,
                z: vec.z - (dragged as THREE.Vector3).z,
            });
        }

        if (!fixed.current || !card.current) return;

        // Fake rope: simple curve from fixed to card (no physics for rope)
        const fixedPos = fixed.current.translation();
        const cardPos = card.current.translation();
        const cardTop = new THREE.Vector3(cardPos.x, cardPos.y + 0.5625, cardPos.z);

        // Create smooth curve
        const midPoint1 = new THREE.Vector3().lerpVectors(fixedPos, cardTop, 0.33);
        const midPoint2 = new THREE.Vector3().lerpVectors(fixedPos, cardTop, 0.66);

        curve.points[0].copy(cardTop);
        curve.points[1].copy(midPoint2);
        curve.points[2].copy(midPoint1);
        curve.points[3].copy(fixedPos);

        if (bandMesh.current) {
            const newGeo = new THREE.TubeGeometry(curve, isMobile ? 16 : 32, 0.06, 8, false);
            if (bandMesh.current.geometry) bandMesh.current.geometry.dispose();
            bandMesh.current.geometry = newGeo;
        }
    });

    return (
        <>
            <group position={[0, 1.5, 0]}>
                <RigidBody ref={fixed} {...segmentProps} type="fixed" />

                {/* ── ID Card ── */}
                <RigidBody
                    ref={card}
                    position={[0, -4.5, 0]}
                    mass={1}
                    linearDamping={0.4}
                    angularDamping={0.6}
                    colliders={false}
                    type={dragged ? 'kinematicPosition' : 'dynamic'}
                >
                    <CuboidCollider args={[0.8, 1.125, 0.01]} />
                    <group
                        scale={1.6}
                        position={[0, -0.5625, -0.05]}
                        onPointerOver={() => hover(true)}
                        onPointerOut={() => hover(false)}
                        onPointerUp={(e: any) => {
                            e.target.releasePointerCapture(e.pointerId);
                            drag(false);
                        }}
                        onPointerDown={(e: any) => {
                            e.target.setPointerCapture(e.pointerId);
                            drag(
                                new THREE.Vector3()
                                    .copy(e.point)
                                    .sub(vec.copy(card.current.translation()))
                            );
                        }}
                    >
                        <mesh geometry={cardGeo} material={cardMat} castShadow />
                        <mesh geometry={clipGeo} material={metalMat} position={[0, 0.65, 0.03]} />
                        <mesh geometry={clampGeo} material={metalMat} position={[0, 0.65, -0.03]} />
                    </group>
                </RigidBody>
            </group>

            {/* ── Rope ── */}
            <mesh ref={bandMesh} material={bandMat} />
        </>
    );
}
