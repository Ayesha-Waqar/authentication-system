import { assets } from '../assets/assets';
import { useAppContext } from '../Context/AppContext';

const Header = () => {
  const {userData} = useAppContext()
  // console.log(userData)

  return (
    <header className="w-full flex flex-col items-center justify-center p-6 bg-gray-50 text-center space-y-4 md:space-y-6">
      {/* Header Image */}
      <img 
        src={assets.header_img} 
        alt="Header" 
        className="w-full max-w-md rounded-lg shadow-md"
      />

      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 flex items-center justify-center gap-2">
        Hey {userData? userData.username: "developer"} 
        <img src={assets.hand_wave} alt="Hand Wave" className="h-8 w-8" />
      </h1>

      {/* Subheading */}
      <h2 className="text-xl md:text-2xl font-semibold text-gray-600">
        Welcome to our App
      </h2>

      {/* Paragraph */}
      <p className="text-gray-500 max-w-xl text-center">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis exercitationem porro deserunt laboriosam ex ab deleniti obcaecati unde at recusandae iste placeat ad et accusantium nulla reprehenderit, dolore illum provident?
      </p>

      {/* Button */}
      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
        Get Started
      </button>
    </header>
  );
};

export default Header;