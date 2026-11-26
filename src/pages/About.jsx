import React from "react";

export default function About() {
    return (
        <section className="about-hero">
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <h1>Music Is More Than a Skill.</h1>
                        <p>It's a Feeling.</p>
                    </div>

                    <div className="col-lg-6">
                        <img
                            src="/images/Live-performance.jpg"
                            alt="Live Music Performance"
                            className="about-hero-img"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}