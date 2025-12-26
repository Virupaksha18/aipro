import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "./pages/Chat";
import Home from "./pages/Home";
import Loading from "./pages/Loading";
import ChatResponse from "./pages/ChatResponse";
import SurpriseIntro from "./pages/SurpriseIntro";
import Login from "./pages/Login";
import SurpriseFinal from "./pages/SurpriseFinal";
import SurpriseLoading from "./pages/SurpriseLoading";
import GiftDrawing from "./pages/GiftDrawing";
import GiftVideo from "./pages/GiftVideo";
import GiftLetter from "./pages/GiftLetter";
import GiftCake from "./pages/GiftCake";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/chat-response" element={<ChatResponse />} />
        <Route path="/surprise-intro" element={<SurpriseIntro />} />
        <Route path="/surprise-loading" element={<SurpriseLoading />} />
        <Route path="/surprise-final" element={<SurpriseFinal />} />
        <Route path="/gift-drawing" element={<GiftDrawing />} />
        <Route path="/gift-video" element={<GiftVideo />} />
        <Route path="/gift-letter" element={<GiftLetter />} />
        <Route path="/gift-cake" element={<GiftCake />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
