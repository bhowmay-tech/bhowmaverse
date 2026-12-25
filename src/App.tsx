import { Component, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import Lenis from 'lenis';
import {
  DEFENDER_FINISHES,
  IDENTITY,
  WORLDS,
  type DefenderFinish,
  type ProjectItem,
  type SkillNode,
} from './data/universe';
import { ALL_ECOSYSTEM_PROJECTS, type EcosystemProject } from './data/projectsEcosystem';
import { soundEngine } from './audio/soundEngine';
import { UniverseScene } from './three/UniverseScene';
import { IntroOverlay } from './components/IntroOverlay';
import { HudNavigation } from './components/HudNavigation';
import { WorldStoryOverlay } from './components/WorldStoryOverlay';
import { ProjectDossier } from './components/ProjectDossier';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class SceneErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'WebGL failed to initialize.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fallback-screen">
          <span className="eyebrow">{IDENTITY.brand}</span>
          <h1>3D Dimension Unavailable</h1>
          <p>{this.state.message}</p>
          <p className="muted-copy">Please reload with hardware acceleration enabled.</p>
          <button type="button" className="enter-universe-btn" onClick={() => window.location.reload()}>
            RELOAD UNIVERSE
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function PreloaderOverlay({ done, onFinished }: { done: boolean; onFinished: () => void }) {
  const { progress } = useProgress();
  const [shownPct, setShownPct] = useState(0);

  useEffect(() => {
    const target = done ? 100 : Math.max(progress, 28);
    const id = window.setInterval(() => {
      setShownPct((prev) => {
        const next = prev + Math.max(2, (target - prev) * 0.22);
        if (done && next >= 99) {
          window.clearInterval(id);
          window.setTimeout(onFinished, 240);
          return 100;
        }
        return Math.min(99, next);
      });
    }, 35);
    return () => window.clearInterval(id);
  }, [progress, done, onFinished]);

  return (
    <div className={`preloader ${shownPct >= 100 ? 'is-hidden' : ''}`} aria-live="polite">
      <div className="preloader-inner">
        <img
          src="/reference/bhowmaverse-logo.png"
          alt="BHOWMAVERSE emblem"
          className="preloader-logo"
          width={64}
          height={64}
        />
        <span className="eyebrow">INITIALIZING UNIVERSE</span>
        <div className="preloader-brand">{IDENTITY.brand}</div>
        <div className="preloader-bar">
          <div className="preloader-bar-fill" style={{ width: `${Math.round(shownPct)}%` }} />
        </div>
        <span className="mono preloader-pct">{Math.round(shownPct)}%</span>
      </div>
    </div>
  );
}

export function App() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 860);
  const [sceneReady, setSceneReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeWorldIndex, setActiveWorldIndex] = useState(0);
  const [hudProgress, setHudProgress] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);
  const [selectedProject, setSelectedProject] = useState<EcosystemProject | null>(null);
  const [defenderFinish] = useState<DefenderFinish>(DEFENDER_FINISHES[0]);
  const [headlightsOn] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const overlayOpenRef = useRef(false);
  const tweenProxy = useRef({ t: 0 });
  const prevWorldRef = useRef(0);

  // Track responsive layout cleanly across resize & mobile rotation
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  // Graceful preloader release once Canvas mounts
  useEffect(() => {
    const timer = window.setTimeout(() => setSceneReady(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  // Smooth scrolling via Lenis coupled to virtual timeline height
  useEffect(() => {
    if (!entered) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      return;
    }
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';

    const lenis = new Lenis({
      duration: 2.1,
      smoothWheel: true,
      wheelMultiplier: 0.6,
      touchMultiplier: 0.85,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: Lenis) => {
      if (overlayOpenRef.current) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, e.scroll / maxScroll));
      targetProgressRef.current = ratio;
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [entered]);

  // Completely lock background scrolling on Page 3 (skill inspector), Page 4 (archive / dossier)
  // while allowing [data-lenis-prevent] modules to scroll natively inside themselves.
  useEffect(() => {
    const isOverlayOpen = Boolean(selectedProject || selectedSkill);
    overlayOpenRef.current = isOverlayOpen;
    if (!entered) return;

    if (isOverlayOpen) {
      gsap.killTweensOf(tweenProxy.current);
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      overlayOpenRef.current = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    };
  }, [selectedProject, selectedSkill, entered]);

  const animateToProgress = useCallback((destinationT: number, duration = 3.2) => {
    const clamped = Math.max(0, Math.min(1, destinationT));
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    gsap.killTweensOf(tweenProxy.current);
    tweenProxy.current.t = targetProgressRef.current;

    gsap.to(tweenProxy.current, {
      t: clamped,
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        targetProgressRef.current = tweenProxy.current.t;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(tweenProxy.current.t * maxScroll, { immediate: true });
        } else {
          window.scrollTo({ top: tweenProxy.current.t * maxScroll });
        }
      },
    });
  }, []);

  const handleEnterUniverse = useCallback(() => {
    setEntered(true);
    soundEngine.playPortalEnter();
    window.setTimeout(() => {
      animateToProgress(WORLDS[0].focusT, 3.6);
    }, 80);
  }, [animateToProgress]);

  const handleSkipIntro = useCallback(() => {
    setEntered(true);
    targetProgressRef.current = WORLDS[0].focusT;
    currentProgressRef.current = WORLDS[0].focusT - 0.02;
    window.setTimeout(() => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: WORLDS[0].focusT * maxScroll });
    }, 60);
  }, []);

  const handleSelectBaseProject = useCallback((project: ProjectItem) => {
    const matched = ALL_ECOSYSTEM_PROJECTS.find((p) => p.id === project.id);
    if (matched) setSelectedProject(matched);
    else setSelectedProject({ ...project, number: '00', tier: 'featured', motif: 'grid' });
  }, []);

  const handleNavigateWorld = useCallback(
    (worldIndex: number) => {
      const target = WORLDS[worldIndex];
      if (!target) return;
      if (!entered) setEntered(true);
      setSelectedSkill(null);
      setSelectedProject(null);
      animateToProgress(target.focusT, 3.4);
    },
    [animateToProgress, entered]
  );

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundOn(next);
    if (next) {
      soundEngine.setWorldTone(WORLDS[activeWorldIndex]?.ambientTone ?? 55);
    }
  }, [activeWorldIndex]);

  const handleProgressSample = useCallback((t: number, worldIdx: number) => {
    setHudProgress(t);
    if (worldIdx !== prevWorldRef.current) {
      prevWorldRef.current = worldIdx;
      setActiveWorldIndex(worldIdx);
      soundEngine.setWorldTone(WORLDS[worldIdx].ambientTone);
    }
  }, []);

  const handleNextWorld = useCallback(() => {
    const next = Math.min(WORLDS.length - 1, activeWorldIndex + 1);
    soundEngine.playTransition();
    handleNavigateWorld(next);
  }, [activeWorldIndex, handleNavigateWorld]);

  return (
    <div className="bhowmaverse-root">
      {/* Persistent Fixed 3D Universe Viewport */}
      <div className="canvas-stage" aria-hidden="false">
        <SceneErrorBoundary>
          <Canvas
            shadows={!isMobile}
            dpr={[1, isMobile ? 1.4 : 2]}
            camera={{ position: [0, 2.4, 58], fov: isMobile ? 54 : 44, near: 0.1, far: 700 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            onCreated={({ gl }) => {
              setSceneReady(true);
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
              gl.domElement.addEventListener('webglcontextrestored', () => {
                setContextLost(false);
              });
            }}
          >
            <Suspense fallback={null}>
              <UniverseScene
                targetProgressRef={targetProgressRef}
                currentProgressRef={currentProgressRef}
                entered={entered}
                isMobile={isMobile}
                activeWorldIndex={activeWorldIndex}
                selectedSkill={selectedSkill}
                onSelectSkill={setSelectedSkill}
                selectedProject={selectedProject}
                onSelectProject={handleSelectBaseProject}
                defenderFinish={defenderFinish}
                headlightsOn={headlightsOn}
                onProgressSample={handleProgressSample}
              />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
        {/* Subtle cinematic letterbox atmospheric vignette */}
        <div className="stage-atmosphere" aria-hidden="true" />
      </div>

      {contextLost && (
        <div className="context-lost-banner">
          Graphics context interrupted — restoring BHOWMAVERSE…
        </div>
      )}

      {/* Preloader */}
      {!loaderGone && <PreloaderOverlay done={sceneReady} onFinished={() => setLoaderGone(true)} />}

      {/* Intro Gateway Overlay */}
      <IntroOverlay
        visible={!entered && loaderGone}
        ready={loaderGone}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onEnter={handleEnterUniverse}
        onSkip={handleSkipIntro}
      />

      {/* Minimal Futuristic Dimensional Navigation */}
      <HudNavigation
        activeWorldIndex={activeWorldIndex}
        progress={hudProgress}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onNavigateWorld={handleNavigateWorld}
        entered={entered}
      />

      {/* World-synchronized restrained editorial story overlays */}
      <WorldStoryOverlay
        entered={entered}
        activeWorldIndex={activeWorldIndex}
        progress={hudProgress}
        selectedSkill={selectedSkill}
        onSelectSkill={setSelectedSkill}
        onNextWorld={handleNextWorld}
      />

      {/* Project Dossier Slide-Over (only from 3D monuments if clicked directly) */}
      <ProjectDossier project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Virtual Scroll Spine driving the continuous 3D camera journey */}
      <div
        ref={scrollContainerRef}
        className="scroll-spine"
        style={{ height: entered ? '960vh' : '100vh' }}
        aria-hidden="true"
      />
    </div>
  );
}
export default App;
