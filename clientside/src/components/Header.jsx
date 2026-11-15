
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <section className="hero-section relative flex flex-col md:flex-row overflow-hidden rounded-3xl mt-5">

      {/* Animated background elements */}
      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>
      <div className="hero-orb orb-three"></div>
      <div className="hero-grid"></div>

      {/* Decorative rings */}
      <div className="hero-ring ring-one"></div>
      <div className="hero-ring ring-two"></div>

      {/* Left content */}
      <div className="hero-content relative z-10 md:w-1/2 flex flex-col items-start justify-center gap-6 px-7 md:px-10 lg:px-16 py-16">

        <div className="hero-badge">
          <span className="hero-status"></span>
          YOUR HEALTH, OUR PRIORITY
        </div>

        <h1 className="hero-heading text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15]">
          Your Health.
          <br />
          Our <span className="gradient-text">Priority.</span>
          <br />
          Trusted Doctors.
        </h1>

        <p className="hero-description text-white/75 text-sm md:text-base leading-7 max-w-md">
          Find experienced doctors, explore specialities and
          book your appointments effortlessly. Better care
          starts with one simple click.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <img
            className="w-28 md:w-32"
            src={assets.group_profiles}
            alt="Doctor profiles"
          />

          <p className="text-white/80 text-sm">
            Trusted by patients.
            <br />
            Designed around your care.
          </p>
        </div>

        <a
          href="#speciality"
          className="hero-button group flex items-center gap-3 px-8 py-4 rounded-full font-semibold"
        >
          Book appointment
          <img
            className="w-4 transition-transform duration-300 group-hover:translate-x-2"
            src={assets.arrow_icon}
            alt=""
          />
        </a>

        <div className="hero-trust flex items-center gap-2 text-xs text-white/60">
          <span className="trust-star">✦</span>
          Easy booking • Trusted care • Simple experience
        </div>
      </div>

      {/* Right image */}
      <div className="hero-image-wrapper relative md:w-1/2 flex items-end justify-center md:justify-end px-4 md:px-0">
        <div className="image-aura"></div>

        <img
          className="hero-doctor-image relative z-10 w-full max-w-[560px] md:absolute md:bottom-0 md:right-0 h-auto object-contain"
          src={assets.header_img}
          alt="Healthcare professionals"
        />

        <div className="floating-card">
          <span className="floating-icon">✚</span>
          <div>
            <strong>Quality Healthcare</strong>
            <small>Care that comes first</small>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 550px;
          background: linear-gradient(
            120deg,
            #101a38 0%,
            #20245b 48%,
            #5146c9 100%
          );
          isolation: isolate;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          opacity: 0.12;
          z-index: -1;
          background-image:
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px);
          background-size: 45px 45px;
          mask-image: linear-gradient(to right, black, transparent);
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(65px);
          pointer-events: none;
          z-index: -1;
          animation: orbMove 9s ease-in-out infinite alternate;
        }

        .orb-one {
          width: 300px;
          height: 300px;
          background: #6558f5;
          top: -120px;
          left: 20%;
        }

        .orb-two {
          width: 260px;
          height: 260px;
          background: #38d9c5;
          opacity: .22;
          bottom: -100px;
          right: 15%;
          animation-delay: 2s;
        }

        .orb-three {
          width: 180px;
          height: 180px;
          background: #a78bfa;
          top: 40%;
          left: 45%;
          opacity: .2;
          animation-delay: 4s;
        }

        .hero-ring {
          position: absolute;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          pointer-events: none;
          z-index: -1;
          animation: ringRotate 25s linear infinite;
        }

        .ring-one {
          width: 380px;
          height: 380px;
          right: 5%;
          top: 5%;
        }

        .ring-two {
          width: 500px;
          height: 500px;
          right: 0;
          top: -5%;
          animation-direction: reverse;
        }

        .hero-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          border: 1px solid rgba(56,217,197,.35);
          border-radius: 30px;
          color: #a5f3e8;
          background: rgba(56,217,197,.09);
          backdrop-filter: blur(12px);
          font-size: 11px;
          letter-spacing: 1.5px;
          animation: fadeUp .8s ease both;
        }

        .hero-status {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #38d9c5;
          box-shadow: 0 0 12px #38d9c5;
          animation: pulse 1.8s infinite;
        }

        .hero-heading {
          animation: fadeUp .9s .1s ease both;
        }

        .gradient-text {
          background: linear-gradient(90deg, #8deee1, #b6a7ff, #ffffff);
          background-size: 200% auto;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          animation: gradientFlow 5s linear infinite;
        }

        .hero-description {
          animation: fadeUp .9s .2s ease both;
        }

        .hero-content > div:nth-of-type(2) {
          animation: fadeUp .9s .3s ease both;
        }

        .hero-button {
          color: #101a38;
          background: linear-gradient(110deg, #ffffff, #c7fff5);
          box-shadow: 0 8px 30px rgba(56,217,197,.2);
          position: relative;
          overflow: hidden;
          transition: transform .3s ease, box-shadow .3s ease;
          animation: fadeUp .9s .4s ease both;
        }

        .hero-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent);
          transform: skewX(-20deg);
          transition: left .65s ease;
        }

        .hero-button:hover::before {
          left: 140%;
        }

        .hero-button:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 15px 40px rgba(56,217,197,.35);
        }

        .hero-trust {
          animation: fadeUp 1s .5s ease both;
        }

        .trust-star {
          color: #38d9c5;
          font-size: 18px;
        }

        .hero-image-wrapper {
          min-height: 350px;
        }

        .image-aura {
          position: absolute;
          width: 75%;
          height: 70%;
          bottom: 0;
          right: 5%;
          background: radial-gradient(ellipse, rgba(56,217,197,.3), transparent 70%);
          filter: blur(30px);
          animation: auraPulse 4s ease-in-out infinite alternate;
        }

        .hero-doctor-image {
          transform-origin: bottom center;
          animation: doctorEntrance 1.2s .2s ease both,
                     doctorFloat 5s 1.4s ease-in-out infinite;
        }

        .floating-card {
          position: absolute;
          z-index: 15;
          top: 30%;
          right: 4%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px 17px;
          border-radius: 15px;
          background: rgba(255,255,255,.94);
          box-shadow: 0 12px 35px rgba(0,0,0,.18);
          animation: cardFloat 4s ease-in-out infinite;
        }

        .floating-icon {
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 11px;
          background: #d8fbf4;
          color: #119b88;
          font-size: 21px;
        }

        .floating-card strong {
          display: block;
          color: #17213f;
          font-size: 11px;
        }

        .floating-card small {
          display: block;
          color: #718096;
          font-size: 9px;
          margin-top: 3px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes doctorEntrance {
          from { opacity: 0; transform: translateY(45px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes doctorFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes orbMove {
          from { transform: translate(0, 0) scale(.9); }
          to { transform: translate(35px, 25px) scale(1.2); }
        }

        @keyframes auraPulse {
          from { opacity: .5; transform: scale(.9); }
          to { opacity: 1; transform: scale(1.12); }
        }

        @keyframes pulse {
          50% { box-shadow: 0 0 0 7px rgba(56,217,197,.12), 0 0 15px #38d9c5; }
        }

        @keyframes gradientFlow {
          to { background-position: 200% center; }
        }

        @keyframes ringRotate {
          to { transform: rotate(360deg); }
        }

        @media(max-width: 767px) {
          .hero-section { min-height: auto; }
          .hero-heading { font-size: 2.7rem; }
          .hero-image-wrapper { min-height: 290px; }
          .hero-doctor-image { max-width: 420px; }
          .floating-card { top: 10%; right: 2%; transform: scale(.85); }
          .ring-one { width: 260px; height: 260px; }
          .ring-two { width: 340px; height: 340px; }
        }

        @media(prefers-reduced-motion: reduce) {
          .hero-section *,
          .hero-section *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Header

