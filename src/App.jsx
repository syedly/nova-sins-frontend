import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import MyBots from './pages/MyBots';
import AllBots from './pages/AllBots';
import Trending from './pages/Trending'; // 1. Import the Trending page
import ChatPage from './pages/ChatPage'; 
import Settings from './pages/Settings';
import Chats from './pages/Chats'; 

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Authenticated Routes with Sidebar/Layout */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/my-bots" element={<MyBots />} />
          <Route path="/all-bots" element={<AllBots />} />
          
          {/* 2. Added the Trending route here */}
          <Route path="/trending" element={<Trending />} />

          <Route path="/chats" element={<Chats />} />

          {/* THE CHAT ROUTE */}
          <Route path="/chat/:botId" element={<ChatPage />} />

          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Redirect Root to Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Catch-all for 404s */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}

export default App;