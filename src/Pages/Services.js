import React from 'react';
import Navbar from '../Component/Navbar';

function Services() {
  return (
    <div className="hero_area">
      <div className="hero_bg_box">
        <div className="bg_img_box">
          <img src="images/hero-bg.png" alt="" style={{ width: '70%', height: '170vh' }} />
          <img src="images/hero-bg.png" alt="" style={{ width: '50%' }} />
        </div>
      </div>

      <header className="header_section">
        <Navbar />  
      </header>

      <section className="services">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <h6 className="card-title" style={{ color: 'white', fontStyle: 'italic' }}>
                <a href="#">ENTREPRENEURSHIP OPPORTUNITIES FOR INTERNATIONAL STUDENTS</a>
              </h6>
              <i>
                <h6 style={{ color: 'white', fontStyle: 'italic' }}>
                  <br></br>
                  <a href="#">Summer School Program</a>
                </h6>
              </i>
              <div className="pt-4">
                <ul>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Mixes international students with local students from local Universities</li>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Focuses on cultural and educational exchange.</li>
                  <i>
                    <h6 style={{ color: 'white', fontStyle: 'italic' }}>
                      <br></br>
                      <a href="#">Education Visits and Activities</a>
                    </h6>
                  </i>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Visits to relevant learning institutions (factories, industrial zones, service providers).</li>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Includes games and fun stories to enhance learning.</li>
                  <i>
                    <h6 style={{ color: 'white', fontStyle: 'italic' }}>
                      <br></br>
                      <a href="#">International Internship Programs</a>
                    </h6>
                  </i>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Hands-on experience in various industries.</li>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Enhances employability and professional growth.</li>
                  <i>
                    <h6 style={{ color: 'white', fontStyle: 'italic' }}>
                      <br></br>
                      <a href="#">Sober Trips</a>
                    </h6>
                  </i>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Exclusive travel experiences for Sober Club members</li>
                  <li style={{ color: 'white', fontStyle: 'italic' }}>Explore tourist areas in Rwanda and beyond (lakes, forests, parks, volcanoes).</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="d-flex flex-column align-items-center">
                <div className="mb-3">
                  <img 
                    src="assets/img/Picture1.jpg" 
                    className="img-fluid" 
                    alt="Image 1" 
                    style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
                  />
                </div>
                <div className="mb-3">
                  <img 
                    src="assets/img/Picture2.jpg" 
                    className="img-fluid" 
                    alt="Image 2" 
                    style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
<br></br>
      <section className="service-details">
        <br></br> <br></br> <br></br>
        <div className="container">
          <div className="row">
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/11.jpg" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Education Initiatives</a></h5>
                  <p className="card-text">Develop and implement projects aligned with the Department of Students, promoting a distinctive culture of community development through innovative educational programs.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/13.png" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Leveraging ICT for Empowerment</a></h5>
                  <p className="card-text">Initiate and leverage Information and Communication Technology (ICT) to empower individuals, fostering a unique sense of community well-being through innovative digital initiatives.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/14.png" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Promoting Sustainable Agriculture Practices</a></h5>
                  <p className="card-text">Undertake projects that promote sustainable agricultural practices, contributing to both environmental consciousness and community development in a distinctive way.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/service-details-4.jpg" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Financial Literacy and Responsible Banking Initiatives</a></h5>
                  <p className="card-text">Implement initiatives related to financial literacy and responsible banking, cultivating a unique atmosphere of financial responsibility within the community.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/15.jpg" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Addressing Substance Abuse and Rehabilitation</a></h5>
                  <p className="card-text">Develop and execute projects aimed at addressing substance abuse and supporting rehabilitation efforts, emphasizing a unique and comprehensive approach to recovery.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div className="card">
                <div className="card-img">
                  <img src="assets/img/16.png" alt="..."/>
                </div>
                <div className="card-body">
                  <h5 className="card-title"><a href="#">Health and Well-being Initiatives</a></h5>
                  <p className="card-text">Launch initiatives that promote overall health and well-being, offering a distinctive perspective on community health programs.</p>
                  <div className="read-more"><a href="#"><i className="bi bi-arrow-right"></i> Read More</a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer" data-aos="fade-up" data-aos-easing="ease-in-out" data-aos-duration="500">
        <div className="footer-top">
          <div className="container">
            <div className="row">

              <div className="col-lg-3 col-md-6 footer-links">
                <h4>Useful Links</h4>
                <ul>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Home</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">About us</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Services</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Terms of service</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Privacy policy</a></li>
                </ul>
              </div>

              <div className="col-lg-3 col-md-6 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Other health activities</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Cultural education</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Other social education without accommodation</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#"> arts and entertainment activities</a></li>
                  <li><i className="bx bx-chevron-right"></i> <a href="#">Creative</a></li>
                </ul>
              </div>

              <div className="col-lg-3 col-md-6 footer-contact">
                <h4>Contact Us</h4>
                <p>
                  Kagarama <br />
                  Kigali, Kicukiro<br />
                  Rwanda <br /><br />
                  <strong>Phone:</strong> +250788872060<br />
                  <strong>Email:</strong>  soberclubrw@gmail.com<br />
                </p>
              </div>

              <div className="col-lg-3 col-md-6 footer-info">
                <h3>About Sober Clubs Rwanda</h3>
                <p>Sober Clubs Rwanda, an organized social enterprise company operating under the legal and regulatory framework of Rwanda, is committed to addressing the critical issue of substance abuse within our community.</p>
                <div className="social-links mt-3">
                  <a href="#" className="twitter"><i className="bx bxl-twitter"></i></a>
                  <a href="#" className="facebook"><i className="bx bxl-facebook"></i></a>
                  <a href="#" className="instagram"><i className="bx bxl-instagram"></i></a>
                  <a href="#" className="linkedin"><i className="bx bxl-linkedin"></i></a>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="container">
          <div className="copyright">
            &copy; 2023 <strong><span>Sober Clubs Rwanda</span></strong>. All Rights Reserved
          </div>
          
        </div>
      </footer>

    </div>
  );
}

export default Services;
