import LandingPage from "../assets/LandingPage.png";
import { useNavigate } from 'react-router-dom'; // Add this import

function Home() {
  const navigate = useNavigate(); // Add this hook

  const handleShowreelClick = () => {
    // You can add any logic here before navigating
    console.log('Navigating to showreel...');
    navigate('/projects');
  };

  return (
    <div className="relative w-full min-h-screen">
      {/* Background image */}
      <img
        src={LandingPage}
        alt="Landing"
        className="w-full min-h-screen object-cover"
      />

      {/* Overlay text */}
      <div className="absolute inset-0 p-8 md:p-24 flex flex-col md:flex-row gap-12">
        {/* Left column */}
        <div className="flex-2 pt-32">
          <p className="text-xl md:text-2xl text-gray-400 mb-2">
            Full-Stack Developer → Motion Designer → Video Editor.
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-700">
            From Idea to Interactive <br /> Experience
          </h1>

          <p className="text-lg md:text-2xl text-gray-400">
            I blend Full-Stack Development, Motion Design,<br />and Video Editing
            to turn concepts into polished,  <br /> professional experiences.
          </p>

          <div className="flex gap-4 mt-6 flex-wrap">
            {/* Button with onClick handler */}
            <button 
              onClick={handleShowreelClick}
              className="px-8 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-[#EA0000] transition"
            >
              Check my Work Samples
            </button>
            
            <button className="px-8 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-[#EA0000] transition">
              Upload your brief
            </button>
            
            <button className="px-8 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-[#EA0000] transition">
              Download my CV
            </button>
          </div>
        </div>

        {/* Right column empty */}
        <div className="flex-1"></div>
      </div>
    </div>
  );
}

export default Home;