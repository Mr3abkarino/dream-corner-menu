import { useEffect, useRef } from "react";
import logo from "./assets/logo.png";
import "./ComingSoon.css";

/**
 * صفحة "استراحة قصيرة" – Dream Corner
 * - لا تعتمد على أي مكتبة إضافية.
 * - كل الأنيميشن بـ CSS، والجمر المتطاير بـ canvas خفيف يتوقف مع إخفاء التبويب.
 * - تحترم prefers-reduced-motion.
 */

const TITLE = "دريم كورنر – Dream Corner | استراحة قصيرة";
const DESC =
  "دريم كورنر في استراحة قصيرة... وراجعين قريب بإذن الله، بذكريات أجمل وتجربة تستحق الانتظار.";

export default function ComingSoon() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  /* عنوان الصفحة ووصفها أثناء الاستراحة (بدون لمس index.html) */
  useEffect(() => {
    document.title = TITLE;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", DESC);
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", "#070605");
  }, []);

  /* إضاءة تتبع المؤشر على الشاشات الكبيرة */
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0, x = 50, y = 38;
    const onMove = (e) => {
      x = (e.clientX / window.innerWidth) * 100;
      y = (e.clientY / window.innerHeight) * 100;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.setProperty("--mx", x + "%");
          el.style.setProperty("--my", y + "%");
          raf = 0;
        });
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* جمر ذهبي صاعد – إحساس الفرن والشواية */
  useEffect(() => {
    const c = canvasRef.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    let w = 0, h = 0, raf = 0;
    const parts = [];

    const spawn = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 12,
      r: Math.random() * 1.6 + 0.5,
      vy: Math.random() * 0.38 + 0.14,
      vx: (Math.random() - 0.5) * 0.15,
      ph: Math.random() * 6.28,
      sp: Math.random() * 0.02 + 0.006,
      a: Math.random() * 0.5 + 0.3,
      hot: Math.random() < 0.28,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(48, Math.max(18, w / 30)));
      while (parts.length < n) parts.push(spawn(true));
      parts.length = n;
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.ph += p.sp;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.ph) * 0.22;
        if (p.y < -12) Object.assign(p, spawn(false));
        const twinkle = 0.55 + 0.45 * Math.sin(p.ph * 3);
        const edge = Math.min(1, p.y / (h * 0.25), (h - p.y + 40) / (h * 0.12));
        const al = p.a * twinkle * Math.max(0, edge);
        const col = p.hot ? "255,150,60" : "232,196,98";
        ctx.fillStyle = `rgba(${col},${al * 0.14})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4.5, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = `rgba(${col},${al})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const d = (s) => ({ "--d": s + "s" });

  return (
    <main className="dc-stage" ref={stageRef} dir="rtl" lang="ar">
      {/* ===== الخلفية السينمائية ===== */}
      <div className="dc-bg" aria-hidden="true">
        <div className="dc-cone" />
        <div className="dc-floor" />
        <div className="dc-pointer" />
        <canvas className="dc-embers" ref={canvasRef} />
        <div className="dc-grain" />
        <div className="dc-vignette" />
      </div>
      <i className="dc-corner dc-c1" aria-hidden="true" />
      <i className="dc-corner dc-c2" aria-hidden="true" />
      <i className="dc-corner dc-c3" aria-hidden="true" />
      <i className="dc-corner dc-c4" aria-hidden="true" />

      {/* ===== المحتوى ===== */}
      <section className="dc-content">
        <div className="dc-logo">
          <span className="dc-halo" aria-hidden="true" />
          <span className="dc-ring" aria-hidden="true" />
          <img src={logo} alt="شعار دريم كورنر – Dream Corner" width="512" height="512" decoding="async" fetchpriority="high" />
        </div>

        <h1 className="dc-title dc-r" style={d(1.9)}>
          <span className="dc-grad">سعدنا بكل لحظة كنتم فيها جزءاً من حكايتنا</span>
          <span className="dc-heart">&nbsp;❤️</span>
        </h1>

        <p className="dc-lead dc-r" style={d(2.9)}>
          شكراً لكل من اختارنا، وشاركنا أوقاتاً جميلة.
        </p>

        <div className="dc-orn dc-r" style={d(3.7)} aria-hidden="true">
          <span /><b /><span />
        </div>

        <p className="dc-pause dc-r" style={d(4.4)}>
          نحن في استراحة قصيرة، لكن حكايتنا لم تنتهِ بعد...
        </p>

        <p className="dc-soon dc-r" style={d(5.6)}>
          نلتقي بكم قريباً بإذن الله، بذكريات أجمل وتجربة تستحق الانتظار.
        </p>

        <footer className="dc-foot">
          <div className="dc-brand dc-r" style={d(6.8)}>
            <span className="dc-brand-en" lang="en" dir="ltr">Dream Corner</span>
            <span className="dc-dash">–</span>
            <span className="dc-brand-ar">دريم كورنر</span>
          </div>
          <div className="dc-tag dc-r" style={d(7.6)}>
            <span>لسه الحكاية مكملة... وراجعين قريب!</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
