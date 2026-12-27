
import './Home.css';
import Services from '../Services/Services';
import About from '../About/About';
import ReviewsSection from '../ReviewsSection/ReviewsSection';

const Home = () => {
  return (
    <>
      <div className='home-container'>
        <img className='company-logo-png' src={require('../../images/company-logo.png')} alt='company logo'/><br /><br />
        <div>
          <img className='services-banner-div' src={require('../../images/services-banner.png')} alt='services banner' />
        </div>
      </div>
      {<About />}
      {<Services />}
      {<ReviewsSection />}
    
    </>
  )
}

export default Home