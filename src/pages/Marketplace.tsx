import React from 'react';
import { ShoppingCart, Tag } from 'lucide-react';

interface MarketplaceProps {
  nfts: any[];
}

const Marketplace: React.FC<MarketplaceProps> = ({ nfts }) => {
  return (
    <div className="pt-32 px-4 max-w-7xl mx-auto pb-20 text-white min-h-screen">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold">Marketplace</h1>
          <p className="text-gray-500 mt-2">NFTs listed for sale on Neura Network</p>
        </div>
        <div className="bg-pink-500/10 border border-pink-500/20 px-4 py-2 rounded-lg text-pink-500 text-sm font-bold">
          {nfts.length} Items
        </div>
      </div>

      {nfts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nfts.map(nft => (
            <div key={nft.id} className="bg-[#16151a] border border-white/5 rounded-2xl overflow-hidden group">
              <img src={nft.image} alt={nft.name} className="w-full aspect-square object-cover transition-transform group-hover:scale-105" />
              <div className="p-4 space-y-4">
                <h3 className="font-bold truncate">{nft.name}</h3>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-xs text-gray-400 font-bold uppercase">Price</span>
                  <span className="font-bold text-green-400">{nft.price}</span>
                </div>
                <button className="w-full bg-white text-black font-bold py-2 rounded-lg hover:bg-pink-500 hover:text-white transition-all flex items-center justify-center gap-2">
                  <ShoppingCart size={18} /> Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-40 border-2 border-dashed border-white/5 rounded-3xl">
          <p className="text-gray-500 text-lg">Marketplace is empty. List an NFT from your gallery!</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;