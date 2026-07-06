/* 

export default function AboutDeatil() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Team"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">Who We Are</span>

          <h1>Building Digital Experiences That Matter</h1>

          <p>
            We are a passionate team of developers and designers dedicated to
            creating modern, responsive, and user-friendly web applications.
            Our mission is to transform ideas into powerful digital products.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h2>150+</h2>
              <p>Projects</p>
            </div>

            <div className="stat">
              <h2>80+</h2>
              <p>Clients</p>
            </div>

            <div className="stat">
              <h2>5+</h2>
              <p>Years Experience</p>
            </div>
          </div>

          <button>Learn More</button>
        </div>
      </div>
    </section>
  );
} */



  export default function AboutDeatil() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          {/* A beautiful image representing Indian heritage and Mughal/Nawabi architecture */}
          <img
            src="https://imgs.search.brave.com/-qhVEk4tObyjbaXcLsyh6-LWSraoiLzKMLdTMo3jDkk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YnJpdGFubmljYS5j/b20vODAvMTAxODAt/MDA0LTI1MDk3MDNF/L1J1bWktRGFyd2F6/YS1UdXJraXNoLUdh/dGUtTHVja25vdy1J/bmRpYS1VdHRhci5q/cGc"
            alt="Lucknow Heritage"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">The Heart of Awadh</span>

          <h1>Muskuraiye, Aap Lucknow Mein Hain!</h1>

          <p>
            Welcome to the City of Nawabs, where history breathes through every alley. 
            From the breathtaking architecture of the Bara Imambara and Rumi Darwaza to 
            the delicate art of Chikankari and the melt-in-your-mouth Galouti kebabs, 
            Lucknow offers a timeless blend of royal heritage, rich cuisine, and unmatched 
            'Tehzeeb' (courtesy and hospitality).
          </p>

          <div className="about-stats">
            <div className="stat">
              <h2>18th</h2>
              <p>Century Heritage</p>
            </div>

            <div className="stat">
              <h2>50+</h2>
              <p>Iconic Monuments</p>
            </div>

            <div className="stat">
              <h2>Infinite</h2>
              <p>Culinary Flavors</p>
            </div>
          </div>

          <button>Discover Awadh</button>
        </div>
      </div>
    </section>
  );
}