import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import MyBots from './pages/MyBots';
import AllBots from './pages/AllBots';
import ChatPage from './pages/ChatPage'; // Ensure this matches your filename
import Settings from './pages/Settings';
// import Trending from './pages/Trending'; // Uncomment if file exists
// import Chats from './pages/Chats'; // This is usually a "List of all active chats"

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

          {/* THE CHAT ROUTE */}
          {/* This matches the navigate(`/chat/${botId}`) call in MyBots.jsx */}
          <Route path="/chat/:botId" element={<ChatPage />} />

          <Route path="/settings" element={<Settings />} />

          {/* Optional: Add Trending back if you have the file */}
          {/* <Route path="/trending" element={<Trending />} /> */}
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