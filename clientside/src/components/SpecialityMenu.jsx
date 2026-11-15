import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
  return (
    <section
      className="speciality-section flex flex-col items-center gap-5 py-20 px-4"
      id="speciality"
    >
      {/* Heading */}
      <div className="text-center speciality-heading">
        <span className="section-tag">EXPLORE SPECIALITIES</span>

        <h1 className="text-3xl md:text-4xl font-bold mt-4 text-[#101A38]">
          Find Care by <span className="speciality-gradient">Speciality</span>
        </h1>

        <p className="text-gray-500 text-sm md:text-base mt-4 max-w-xl mx-auto leading-7">
          Discover experienced specialists across different medical
          fields and find the right care for your needs.
        </p>
      </div>

      {/* Speciality Cards */}
      <div className="speciality-list flex sm:justify-center gap-5 pt-8 w-full overflow-x-auto pb-5">
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            className="speciality-card group flex flex-col items-center flex-shrink-0"
            key={index}
            to={`/doctors/${item.speciality}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="speciality-image-box">
              <div className="speciality-icon-bg"></div>

              <img
                className="speciality-image w-20 sm:w-24 relative z-10"
                src={item.image}
                alt={item.speciality}
                loading="lazy"
              />

              <span className="speciality-arrow">↗</span>
            </div>

            <p className="speciality-name mt-4 text-sm font-semibold text-[#263454] text-center">
              {item.speciality}
            </p>

            <span className="speciality-underline"></span>
          </Link>
        ))}
      </div>

      <style>{`
        .speciality-section {
          background: linear-gradient(180deg, #ffffff 0%, #f5f6ff 100%);
        }

        .section-tag {
          display: inline-block;
          color: #6558f5;
          background: #eeecff;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .speciality-gradient {
          background: linear-gradient(90deg, #6558f5, #20bfae);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .speciality-heading {
          animation: specialityFade 0.8s ease both;
        }

        .speciality-list {
          scrollbar-width: none;
        }

        .speciality-list::-webkit-scrollbar {
          display: none;
        }

        .speciality-card {
          width: 125px;
          text-decoration: none;
          animation: specialityFade 0.7s ease both;
          transition: transform 0.35s ease;
        }

        .speciality-card:hover {
          transform: translateY(-10px);
        }

        .speciality-image-box {
          width: 112px;
          height: 112px;
          border-radius: 28px;
          background: linear-gradient(145deg, #e9e8ff, #e0faf5);
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(101, 88, 245, 0.08);
          transition: all 0.4s ease;
        }

        .speciality-icon-bg {
          position: absolute;
          width: 65px;
          height: 65px;
          border-radius: 50%;
          background: rgba(101, 88, 245, 0.1);
          transition: all 0.4s ease;
        }

        .speciality-image {
          transition: transform 0.45s cubic-bezier(.2,.8,.2,1);
        }

        .speciality-card:hover .speciality-image-box {
          background: linear-gradient(145deg, #6558f5, #38d9c5);
          border-color: transparent;
          box-shadow: 0 15px 35px rgba(101, 88, 245, 0.22);
        }

        .speciality-card:hover .speciality-icon-bg {
          background: rgba(255,255,255,0.2);
          transform: scale(1.8);
        }

        .speciality-card:hover .speciality-image {
          transform: scale(1.16) rotate(-5deg);
        }

        .speciality-arrow {
          position: absolute;
          top: 9px;
          right: 12px;
          color: white;
          opacity: 0;
          transform: translate(-5px, 5px);
          transition: all 0.3s ease;
          font-size: 18px;
          z-index: 2;
        }

        .speciality-card:hover .speciality-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .speciality-name {
          transition: color 0.3s ease;
        }

        .speciality-card:hover .speciality-name {
          color: #6558f5;
        }

        .speciality-underline {
          height: 3px;
          width: 0;
          border-radius: 10px;
          margin-top: 8px;
          background: linear-gradient(90deg, #6558f5, #38d9c5);
          transition: width 0.35s ease;
        }

        .speciality-card:hover .speciality-underline {
          width: 45px;
        }

        @keyframes specialityFade {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 640px) {
          .speciality-image-box {
            width: 95px;
            height: 95px;
            border-radius: 23px;
          }

          .speciality-card {
            width: 105px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .speciality-section *,
          .speciality-section *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}

export default SpecialityMenu

