import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-xl mx-auto mt-20 text-center">
      <h1 className="text-3xl font-bold">
        Hello, {user ? `${user.name}` : 'Guest'}
      </h1>
      <p className="mt-2 text-gray-700">Welcome to Book Keeping</p>
    </div>
  );
};

export default Home;