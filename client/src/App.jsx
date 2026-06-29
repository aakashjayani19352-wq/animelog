import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Anime from './pages/Anime';
import Manga from './pages/Manga';
import Gallery from './pages/Gallery';
import Join from './pages/Join';
import Profile from './pages/Profile';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import OrderConfirm from './pages/OrderConfirm';
import ChatRooms from './pages/ChatRooms';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/anime"         element={<Anime />} />
        <Route path="/manga"         element={<Manga />} />
        <Route path="/gallery"       element={<Gallery />} />
        <Route path="/join"          element={<Join />} />
        <Route path="/profile"       element={<Profile />} />
        <Route path="/shop"          element={<Shop />} />
        <Route path="/shop/:id"      element={<ProductDetail />} />
        <Route path="/order-confirm" element={<OrderConfirm />} />
        <Route path="/chat"          element={<ChatRooms />} />
      </Routes>
    </BrowserRouter>
  );
}
