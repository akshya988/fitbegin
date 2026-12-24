"use client";

import { useState } from "react";

const facilities = [
  ["🏋", "Personal Trainer"],
  ["🥗", "Nutrition Plan"],
  ["⚙", "Exclusive Instruments"],
  ["🚿", "Shower Facility"],
  ["🔒", "Personal Locker"],
  ["👥", "Fitness Community"],
];

const services = [
  "Personal Training",
  "Assessments",
  "Group Fitness Classes",
  "Nutrition Coaching",
];

const trainers = [
  ["Alex Carter", "Strength Coach"],
  ["Anna Diaz", "Fitness Coach"],
  ["Ethan Park", "Cardio Trainer"],
  ["Chris Lee", "Bodybuilding Coach"],
];

const images = [
  "1534438327276-14e5300c3a48",
  "1517836357463-d25dfeac3438",
  "1518611012118-696072aa579a",
  "1571019613454-1cb2f99b2d8b",
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const photo = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

  return (
    <main>
      <header>
        <a className="logo" href="#home">FITBEGIN</a>

        <button className="menu" onClick={() => setMenu(!menu)}>
          ☰
        </button>

        <nav className={menu ? "open" : ""}>
          {["Home", "About", "Blog", "Services", "Trainers"].map(item => (
            <a key={item}
              href={item === "Home" ? "#home" : "#" + item.toLowerCase()}
              onClick={() => setMenu(false)}>
              {item}
            </a>
          ))}
        </nav>

        <a className="call" href="#contact">BOOK FREE CALL</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-inner">
          <div>
            <small>— UNLEASH YOUR POTENTIAL</small>

            <h1>
              Once you start<br />
              <span>EXERCISING</span><br />
              Never Stop
            </h1>

            <p>
              As soon as you start exercising regularly,
              you will notice positive changes in your
              health, fitness and overall wellbeing.
            </p>

            <div className="stats">
              <b>500+<small> MEMBERS</small></b>
              <b>50+<small> TRAINERS</small></b>
            </div>
          </div>

          <div className="hero-image">
            <img src={photo(images[1])} alt="Fitness training" />
            <div className="tag">
              🏆 100%
              <small>Commitment to fitness</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="facilities">
        <div className="heading">
          <small>WHAT WE OFFER</small>
          <h2>Top Facilities</h2>
          <p>Discover facilities designed for your fitness journey.</p>
        </div>

        <div className="facility-grid">
          {facilities.map(([icon, title]) => (
            <article key={title}>
              <i>{icon}</i>
              <h3>{title}</h3>
              <p>
                A supportive environment designed to help
                you achieve your fitness goals.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <div>
          <small>ABOUT FITBEGIN</small>
          <h2>We believe in doing the right thing</h2>
          <p>
            We help you build healthier habits, achieve
            your goals and become the best version of yourself.
          </p>

          <div className="features">
            <article>
              🏆
              <h3>Growth</h3>
              <p>Discover what you are capable of.</p>
            </article>

            <article>
              💚
              <h3>Respect</h3>
              <p>Everyone belongs in our community.</p>
            </article>
          </div>

          <a className="outline" href="#services">
            Learn More →
          </a>
        </div>

        <img src={photo(images[3])} alt="Gym training" />
      </section>

      <section className="section" id="services">
        <div className="heading">
          <h2>Services</h2>
          <p>Find the right program for your fitness journey.</p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article key={service}>
              <img src={photo(images[index])} alt={service} />
              <div>
                <h3>{service}</h3>
                <a href="#contact">↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section banner">
        <div>
          <small>FITNESS THAT WORKS</small>
          <h2>
            Build your best body at our
            <span> fitness club</span>
          </h2>
          <p>
            Discover your strength with professional
            trainers and a supportive community.
          </p>
          <a className="outline" href="#contact">
            Explore Now →
          </a>
        </div>

        <div className="collage">
          {images.map(id => (
            <img key={id} src={photo(id)} alt="Gym" />
          ))}
        </div>
      </section>

      <section className="section" id="trainers">
        <div className="heading">
          <h2>Our Trainers</h2>
          <p>Meet our passionate fitness professionals.</p>
        </div>

        <div className="trainer-grid">
          {trainers.map(([name, role], index) => (
            <article key={name}>
              <img src={photo(images[index])} alt={name} />
              <div>
                <b>{name}</b>
                <small>{role}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="testimonials">
        <div className="heading">
          <h2>Testimonial</h2>
          <p>See what our community says.</p>
        </div>

        <div className="review-grid">
          {["Alex Almeida", "Caleb Hart", "Harper Quinn"].map(name => (
            <article key={name}>
              <div className="avatar">{name[0]}</div>
              <p>
                The trainers and community make every
                workout enjoyable. I feel stronger,
                healthier and more confident!
              </p>
              <div className="stars">★★★★★</div>
              <b>{name}</b>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="blog">
        <div className="blog-heading">
          <h2>BLOG</h2>
          <a className="outline" href="#articles">
            Read the blog →
          </a>
        </div>

        <div className="blog-grid" id="articles">
          <article className="wide">
            <img src={photo(images[2])} alt="Workout" />
            <h3>BEST FULL-BODY HOME GYM MACHINES!</h3>
          </article>

          <article>
            <h3>
              READY, SET, GO! HOW TO START RUNNING
              TO STAY FIT
            </h3>
            <p>Build healthy habits one step at a time.</p>
          </article>

          <article>
            <img src={photo(images[1])} alt="Running" />
            <h3>OVERCOMING LAZINESS IN SPORTS</h3>
          </article>

          <article>
            <img src={photo(images[0])} alt="Training" />
            <h3>ATHLETIC TRAINING AND HARD STYLES</h3>
          </article>

          <article>
            <h3>Workout Knowledge</h3>
            <p>
              Bodybuilding · Beginner · Fitness ·
              Healthy Food
            </p>
          </article>
        </div>
      </section>

      <footer id="contact">
        <div>
          <a className="logo" href="#home">FITBEGIN</a>
          <p>
            Unleash your potential and start your
            fitness journey today.
          </p>
        </div>

        <div>
          <b>EXPLORE</b>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#trainers">Trainers</a>
        </div>

        <div>
          <b>COMPANY</b>
          <a href="#blog">Our Blog</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#facilities">Facilities</a>
        </div>

        <div>
          <b>NEWSLETTER</b>
          <p>Get the latest fitness news and tips.</p>

          <form onSubmit={event => {
            event.preventDefault();
            setMessage("Thank you for subscribing!");
            setEmail("");
          }}>
            <input
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={event => setEmail(event.target.value)}
            />
            <button type="submit">Notify</button>
          </form>

          <small>{message}</small>
        </div>

        <p className="copyright">
          © 2026 FITBEGIN. All rights reserved.
        </p>
      </footer>
    </main>
  );
}