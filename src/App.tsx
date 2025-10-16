import { Routes, Route } from 'react-router-dom';

import ProfilePage from './pages/profile';
import UsersPage from './pages/users';
import UserDetailPage from './pages/users/user-detail';
import { AuthenticatedLayout } from './components';

function App() {
  return (
    <Routes>
      <Route path='/' element={<AuthenticatedLayout />}>
        <Route index element={<UsersPage />} />
        <Route path='users' element={<UsersPage />} />
        <Route path='users/:id' element={<UserDetailPage />} />
        <Route path='profile' element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
