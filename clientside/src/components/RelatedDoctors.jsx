
import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const [relDoc, setRelDocs] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDocs(doctorsData);
    } else {
      setRelDocs([]);
    }
  }, [doctors, speciality, docId]);

  return (
    <section className="related-section flex flex-col items-center gap-5 my-20 px-4 md:mx-10">

      {/* Heading */}
      <div className="text-center related-heading">
        <span className="related-tag">MORE EXPERTS FOR YOU</span>

        <h1 className="text-3xl md:text-4xl font-bold text-[#101A38] mt-4">
          Related <span className="related-gradient">Doctors</span>
        </h1>

        <p className="text-gray-500 text-sm md:text-base mt-3 max-w-lg mx-auto">
          Explore more specialists in the same field and find
          the right healthcare professional for you.
        </p>
      </div>

      {/* Related doctor cards */}
      {relDoc.length > 0 ? (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pt-6">

          {relDoc.slice(0, 5).map((item, index) => (
            <div
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                scrollTo(0, 0);
              }}
              className="related-doctor-card group cursor-pointer"
              key={item._id || index}
              style={{ animationDelay: `${index * 100}ms` }}
            >

              <div className="related-image-box">
                <img
                  src={item.image}
                  alt={item.name}
                  className="related-doctor-image"
                  loading="lazy"
                />

                <span className="related-view-icon">↗</span>
              </div>

              <div className="related-card-content">

                <span className={`related-availability ${
                  item.available ? "available" : "unavailable"
                }`}>
                  <span className="related-status-dot"></span>
                  {item.available ? "Available" : "Not Available"}
                </span>

                <h3 className="related-doctor-name">{item.name}</h3>

                <p className="related-speciality">{item.speciality}</p>

                <div className="related-card-footer">
                  <span>Book Appointment</span>
                  <span className="related-arrow">→</span>
                </div>

              </div>
            </div>
          ))}

        </div>
      ) : (
        <p className="text-gray-500 text-sm py-10">
          No other doctors available in this speciality right now.
        </p>
      )}

      {/* Explore all */}
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="related-explore-button"
      >
        Explore All Doctors <span>→</span>
      </button>

      <style>{`
        .related-section {
          background: linear-gradient(180deg, #ffffff, #f5f6ff);
          padding-top: 45px;
          padding-bottom: 45px;
          border-radius: 24px;
        }

        .related-tag {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 30px;
          background: #eeecff;
          color: #6558f5;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .related-gradient {
          background: linear-gradient(90deg, #6558f5, #20bfae);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .related-heading {
          animation: relatedFade .7s ease both;
        }

        .related-doctor-card {
          overflow: hidden;
          border-radius: 20px;
          background: white;
          border: 1px solid #e9eaff;
          box-shadow: 0 5px 20px rgba(16,26,56,.04);
          animation: relatedFade .7s ease both;
          transition: transform .4s ease, box-shadow .4s ease;
        }

        .related-doctor-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 18px 38px rgba(101,88,245,.15);
        }

        .related-image-box {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1 / 1.05;
          background: linear-gradient(145deg,#e9e8ff,#e0faf5);
        }

        .related-doctor-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .related-doctor-card:hover .related-doctor-image {
          transform: scale(1.08);
        }

        .related-view-icon {
          position: absolute;
          bottom: 14px;
          right: 14px;
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: white;
          background: rgba(16,26,56,.85);
          opacity: 0;
          transform: translateY(8px);
          transition: all .3s ease;
        }

        .related-doctor-card:hover .related-view-icon {
          opacity: 1;
          transform: translateY(0);
        }

        .related-card-content {
          padding: 17px;
        }

        .related-availability {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 10px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .related-availability.available {
          color: #10977f;
          background: #e5faf4;
        }

        .related-availability.unavailable {
          color: #737b8c;
          background: #f1f2f5;
        }

        .related-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .related-doctor-name {
          color: #101a38;
          font-size: 16px;
          font-weight: 700;
          transition: color .3s ease;
        }

        .related-doctor-card:hover .related-doctor-name {
          color: #6558f5;
        }

        .related-speciality {
          color: #7b8498;
          font-size: 13px;
          margin-top: 5px;
        }

        .related-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #eff0f8;
          margin-top: 15px;
          padding-top: 12px;
          color: #6558f5;
          font-size: 12px;
          font-weight: 600;
        }

        .related-arrow {
          font-size: 18px;
          transition: transform .3s ease;
        }

        .related-doctor-card:hover .related-arrow {
          transform: translateX(5px);
        }

        .related-explore-button {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 30px;
          border-radius: 40px;
          color: white;
          background: linear-gradient(110deg,#6558f5,#5146c9);
          box-shadow: 0 8px 25px rgba(101,88,245,.2);
          font-size: 14px;
          font-weight: 600;
          transition: all .3s ease;
        }

        .related-explore-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(101,88,245,.3);
        }

        .related-explore-button span {
          transition: transform .3s ease;
        }

        .related-explore-button:hover span {
          transform: translateX(5px);
        }

        @keyframes relatedFade {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(prefers-reduced-motion: reduce) {
          .related-section *,
          .related-section *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default RelatedDoctors;

