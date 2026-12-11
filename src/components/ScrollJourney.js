import { useEffect } from "react";

const scenes = ["home", "skills", "experience", "projects", "highlights", "connect"];

export default function ScrollJourney() {
  useEffect(() => {
    let frame = null;
    const updateProgress = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        document.documentElement.style.setProperty("--journey-progress", `${Math.min(1, Math.max(0, progress)) * 100}%`);
        frame = null;
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const visibleScenes = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visibleScenes[0]) document.body.dataset.journeyScene = visibleScenes[0].target.id;
    }, { threshold: [0.15, 0.35, 0.6] });

    scenes.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty("--journey-progress");
      delete document.body.dataset.journeyScene;
    };
  }, []);

  return <div className="journey-progress" aria-hidden="true"><span /></div>;
}
