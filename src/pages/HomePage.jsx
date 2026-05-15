import UserProfile from '../components/UserProfile/UserProfile';

const HomePage = () => {
  return (
    <div>
      <UserProfile
        user={{ name: 'Mark', age: 16, email: 'mark@gmail.com' }}
      />
    </div>
  );
};

export default HomePage;
