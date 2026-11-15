
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <section className="medinova-doctors py-20 px-4 md:px-10">

      {/* Section heading */}
      <div className="text-center mb-12 doctor-heading">
        <span className="doctor-tag">MEET OUR SPECIALISTS</span>

        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38] mt-4">
          Top Doctors to <span className="doctor-gradient">Book</span>
        </h1>

        <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg mx-auto leading-7">
          Connect with experienced healthcare professionals
          dedicated to your health and well-being.
        </p>
      </div>

      {/* Doctor cards */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pt-4">

        {doctors.slice(0, 10).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            className="medinova-doctor-card group cursor-pointer"
            key={item._id || index}
            style={{ animationDelay: `${index * 100}ms` }}
          >

            {/* Doctor image */}
            <div className="doctor-image-container">
              <img
                className="doctor-image"
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <span className="doctor-view-icon">↗</span>
            </div>

            {/* Doctor details */}
            <div className="doctor-card-content">

              <div className={`doctor-availability ${
                item.available ? "is-available" : "is-unavailable"
              }`}>
                <span className="availability-dot"></span>
                {item.available ? "Available" : "Not Available"}
              </div>

              <h3 className="doctor-name">
                {item.name}
              </h3>

              <p className="doctor-speciality">
                {item.speciality}
              </p>

              <div className="doctor-card-footer">
                <span>View Profile</span>
                <span className="doctor-arrow">→</span>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Explore button */}
      <div className="text-center mt-14">
        <button
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
          className="doctor-explore-button"
        >
          Explore All Doctors
          <span>→</span>
        </button>
      </div>

      <style>{`
        .medinova-doctors {
          background: linear-gradient(180deg, #ffffff 0%, #f5f6ff 100%);
        }

        .doctor-tag {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 30px;
          background: #eeecff;
          color: #6558f5;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.8px;
        }

        .doctor-gradient {
          background: linear-gradient(90deg, #6558f5, #20bfae);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .doctor-heading {
          animation: doctorFadeUp .8s ease both;
        }

        .medinova-doctor-card {
          overflow: hidden;
          border-radius: 20px;
          background: white;
          border: 1px solid #e9eaff;
          box-shadow: 0 5px 20px rgba(16, 26, 56, .04);
          animation: doctorFadeUp .7s ease both;
          transition: transform .4s ease, box-shadow .4s ease, border-color .4s ease;
        }

        .medinova-doctor-card:hover {
          transform: translateY(-10px);
          border-color: #b9b1ff;
          box-shadow: 0 18px 40px rgba(101, 88, 245, .15);
        }

        .doctor-image-container {
          position: relative;
          overflow: hidden;
          background: linear-gradient(145deg, #e9e8ff, #e0faf5);
          aspect-ratio: 1 / 1.05;
        }

        .doctor-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s cubic-bezier(.2,.8,.2,1);
        }

        .medinova-doctor-card:hover .doctor-image {
          transform: scale(1.08);
        }

        .doctor-view-icon {
          position: absolute;
          bottom: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: white;
          background: rgba(16, 26, 56, .8);
          backdrop-filter: blur(8px);
          opacity: 0;
          transform: translateY(8px);
          transition: all .3s ease;
        }

        .medinova-doctor-card:hover .doctor-view-icon {
          opacity: 1;
          transform: translateY(0);
        }

        .doctor-card-content {
          padding: 17px;
        }

        .doctor-availability {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 30px;
          margin-bottom: 12px;
        }

        .is-available {
          background: #e5faf4;
          color: #10977f;
        }

        .is-unavailable {
          background: #f1f2f5;
          color: #737b8c;
        }

        .availability-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .is-available .availability-dot {
          animation: availabilityPulse 2s infinite;
        }

        .doctor-name {
          color: #101a38;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.4;
          transition: color .3s ease;
        }

        .medinova-doctor-card:hover .doctor-name {
          color: #6558f5;
        }

        .doctor-speciality {
          color: #7b8498;
          font-size: 13px;
          margin-top: 5px;
        }

        .doctor-card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid #eff0f8;
          margin-top: 15px;
          padding-top: 12px;
          color: #6558f5;
          font-size: 12px;
          font-weight: 600;
        }

        .doctor-arrow {
          font-size: 18px;
          transition: transform .3s ease;
        }

        .medinova-doctor-card:hover .doctor-arrow {
          transform: translateX(5px);
        }

        .doctor-explore-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          padding: 14px 32px;
          border-radius: 40px;
          color: white;
          font-size: 14px;
          font-weight: 600;
          background: linear-gradient(110deg, #6558f5, #5146c9);
          box-shadow: 0 8px 25px rgba(101, 88, 245, .2);
          transition: all .3s ease;
        }

        .doctor-explore-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(101, 88, 245, .32);
        }

        .doctor-explore-button span {
          transition: transform .3s ease;
        }

        .doctor-explore-button:hover span {
          transform: translateX(5px);
        }

        @keyframes doctorFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes availabilityPulse {
          50% { box-shadow: 0 0 0 5px rgba(16, 151, 127, .12); }
        }

        @media(prefers-reduced-motion: reduce) {
          .medinova-doctors *,
          .medinova-doctors *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TopDoctors;
