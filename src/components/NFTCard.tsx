import React from 'react';
import { Twitter, Trash2, ShoppingCart } from 'lucide-react';

interface NFTCardProps {
  nft: { id: string; name: string; image: string; price: string; isForSale?: boolean };
  onDelete: (id: string) => void;
  onSell: (id: string) => void;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, onDelete, onSell }) => {
  
  const shareOnX = () => {
    // Texto marcando a @Neura_io
    const text = encodeURIComponent(`Acabei de mintar "${nft.name}" no NFT Creator Studio da @Neura_io! 🚀`);
    // URL que o X usará para buscar a preview (funciona após o deploy)
    const shareUrl = window.location.origin; 

    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}`, '_blank');
  };

  return (
    <div className="bg-[#16151a] border border-white/5 rounded-2xl overflow-hidden group hover:border-pink-500/50 transition-all">
      <div className="relative">
        <img src={nft.image} alt={nft.name} className="w-full aspect-square object-cover" />
        {nft.isForSale && <div className="absolute top-2 left-2 bg-green-500 text-[10px] font-bold px-2 py-1 rounded">À VENDA</div>}
      </div>
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white font-bold truncate pr-2">{nft.name}</h3>
          <span className="text-pink-500 font-bold text-sm">{nft.price}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {/* Compartilhar no X */}
          <button onClick={shareOnX} className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
            <Twitter size={18} className="mx-auto"/>
          </button>
          {/* Colocar à venda no Marketplace */}
          <button onClick={() => onSell(nft.id)} disabled={nft.isForSale} className={`p-2 rounded-lg transition-all ${nft.isForSale ? 'bg-gray-800 text-gray-600' : 'bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white'}`}>
            <ShoppingCart size={18} className="mx-auto"/>
          </button>
          {/* Deletar da Galeria */}
          <button onClick={() => onDelete(nft.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all">
            <Trash2 size={18} className="mx-auto"/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;