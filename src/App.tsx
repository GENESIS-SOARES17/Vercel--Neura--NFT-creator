import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CreateNFTForm from './components/CreateNFTForm';
import NFTCard from './components/NFTCard';
import Marketplace from './pages/Marketplace';

interface NFT {
  id: string;
  name: string;
  image: string;
  price: string;
  isForSale?: boolean;
}

function App() {
  const [nfts, setNfts] = useState<NFT[]>([]);

  const deleteNFT = (id: string) => {
    setNfts(prev => prev.filter(nft => nft.id !== id));
  };

  const listForSale = (id: string) => {
    setNfts(prev => prev.map(nft => 
      nft.id === id ? { ...nft, isForSale: true } : nft
    ));
    alert("Listing successful!");
  };

  const addNFTs = (newItems: NFT[]) => {
    setNfts(prev => [...newItems, ...prev]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0B0A11]">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<div className="pt-40 text-center text-white"><h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">NFT Creator Studio</h1></div>} />
            <Route path="/create" element={<div className="pt-32"><CreateNFTForm onMintSuccess={addNFTs} /></div>} />
            <Route path="/gallery" element={
              <div className="pt-32 px-4 max-w-7xl mx-auto pb-20">
                <h1 className="text-3xl font-bold text-white mb-8">My Gallery</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {nfts.map(nft => (
                    <NFTCard key={nft.id} nft={nft} onDelete={deleteNFT} onSell={listForSale} />
                  ))}
                </div>
              </div>
            } />
            <Route path="/marketplace" element={<Marketplace nfts={nfts.filter(n => n.isForSale)} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;