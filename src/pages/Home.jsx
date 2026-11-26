
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { classes, musicStyles, genreDetails } from "../data";
import ClassCard from "../components/ClassCard";

export default function Home() {

  const [selectedGenre, setSelectedGenre] = useState(null);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <p className="eyebrow">
                MUSIC LESSONS FOR EVERY GENERATION
              </p>

              <h1>
                Find Your Rhythm.
                <br />
                <span>Play Your Story.</span>
              </h1>

              <p className="hero-copy">
                From Bollywood favourites and Indian classical
                music to pop, rock and jazz — learn the music
                you love with supportive coaches.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link to="/classes" className="btn btn-purple btn-lg">
                  Explore Classes
                </Link>

                <Link to="/join" className="btn btn-outline-light btn-lg">
                  Join Now
                </Link>
              </div>

              <p className="hero-note">
                <i className="bi bi-check-circle-fill"></i>
                {" "}Kids, teens and adults welcome
              </p>
            </div>

            <div className="col-lg-6">
              <img
                className="hero-photo"
                src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1400&h=1000&fit=crop&auto=format&q=85"
                alt="Singer performing on stage"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section-space">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                className="hero-photo"
                src="/images/Live-performance.jpg"
                alt="Live concert performance"
              />
            </div>

            <div className="col-lg-6">
              <p className="eyebrow">ABOUT MEETICULOUS</p>

              <h2 className="section-title">
                Music Is More Than a Skill.
                <span> It's a Feeling.</span>
              </h2>

              <p className="section-copy">
                Meeticulous is a welcoming place for music
                lovers to learn, practise and grow. Choose an
                instrument, explore different genres and learn
                at your own pace with a coach.
              </p>

              <Link to="/about" className="text-link">
                Discover our story
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* CLASSES SECTION */}
      <section className="section-space section-alt">
        <div className="container">

          <div className="section-heading text-center">
            <p className="eyebrow">OUR MUSIC PROGRAMS</p>

            <h2 className="section-title">
              Explore Our Classes
            </h2>

            <p className="section-copy">
              Choose the instrument you love and start learning.
            </p>
          </div>

          <div className="row g-4">
            {classes.map((item) => (
              <div className="col-sm-6 col-xl-3" key={item.id}>
                <ClassCard item={item} />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* MUSIC GENRES SECTION */}
      <section className="section-space">
        <div className="container">

          <div className="section-heading text-center">
            <p className="eyebrow">YOUR TASTE, YOUR SOUND</p>

            <h2 className="section-title">
              Explore Music Genres
            </h2>

            <p className="section-copy">
              From timeless traditions to today's chart-toppers.
              Select a genre to discover more about it.
            </p>
          </div>

          {/* GENRE BUTTONS */}
          <div className="genre-cloud">
            {musicStyles.map((style) => (
              <button
                type="button"
                key={style}
                className={`genre-pill ${selectedGenre === style ? "active" : ""
                  }`}
                onClick={() =>
                  setSelectedGenre(
                    selectedGenre === style ? null : style
                  )
                }
              >
                {style}
              </button>
            ))}
          </div>

          {/* SELECTED GENRE DETAILS */}
          {selectedGenre && genreDetails[selectedGenre] && (
            <div className="genre-details mt-5">

              <div className="text-center">

                <p className="eyebrow">
                  DISCOVER YOUR MUSIC
                </p>

                <h3>{selectedGenre}</h3>

                <p className="genre-about">
                  {genreDetails[selectedGenre].about}
                </p>

              </div>

              <div className="row g-3 mt-3">

                <div className="col-md-4">
                  <div className="genre-info">
                    <i className="bi bi-music-note-beamed"></i>
                    <h5>What You Will Learn</h5>
                    <p>{genreDetails[selectedGenre].details}</p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="genre-info">
                    <i className="bi bi-people"></i>
                    <h5>Suitable For</h5>
                    <p>{genreDetails[selectedGenre].suitable}</p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="genre-info">
                    <i className="bi bi-award"></i>
                    <h5>Learning Level</h5>
                    <p>{genreDetails[selectedGenre].level}</p>
                  </div>
                </div>

              </div>

              <div className="text-center mt-4">
                <Link
                  to="/join"
                  className="btn btn-purple btn-lg"
                >
                  Join {selectedGenre} Class
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>

            </div>
          )}

          {/* JOIN BUTTON */}
          {!selectedGenre && (
            <div className="text-center mt-4">
              <Link to="/join" className="btn btn-purple">
                Choose Your Music Style
              </Link>
            </div>
          )}

        </div>
      </section>

    </>
  );
}
