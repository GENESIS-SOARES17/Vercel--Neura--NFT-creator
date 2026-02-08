import React, { useState } from 'react';
import { Upload, Loader2, Plus, Layers } from 'lucide-react';

interface Props { 
  onMintSuccess: (items: any[]) => void; 
}

const CreateNFTForm: React.FC<Props> = ({ onMintSuccess }) => {
  const [mintType, setMintType] = useState<'single' | 'batch'>('single');
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('0.1');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMint = () => {
    if (!file || !name) return alert("Por favor, preencha o nome e selecione um arquivo!");
    setLoading(true);
    
    setTimeout(() => {
      const items = Array.from({ length: quantity }).map((_, i) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: `${name} ${quantity > 1 ? `#${i + 1}` : ''}`,
        image: URL.createObjectURL(file),
        price: `${price} ANKR`,
        isForSale: false
      }));
      
      onMintSuccess(items);
      setLoading(false);
      alert(`Sucesso! ${quantity} NFT(s) criados.`);
      setName('');
      setFile(null);
      setQuantity(1);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 text-white bg-[#16151a] rounded-3xl border border-white/5">
      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => setMintType('single')} className={`p-4 rounded-xl border-2 flex items-center justify-center gap-2 ${mintType === 'single' ? 'border-pink-500 bg-pink-500/10' : 'border-white/5 text-gray-500'}`}><Plus size={18}/> Single</button>
        <button onClick={() => setMintType('batch')} className={`p-4 rounded-xl border-2 flex items-center justify-center gap-2 ${mintType === 'batch' ? 'border-pink-500 bg-pink-500/10' : 'border-white/5 text-gray-500'}`}><Layers size={18}/> Batch</button>
      </div>

      <input placeholder="NFT Name" className="w-full bg-black/40 p-4 rounded-xl border border-white/10 outline-none focus:border-pink-500" value={name} onChange={e => setName(e.target.value)} />

      <div className="border-2 border-dashed border-white/10 p-10 text-center rounded-xl relative group bg-black/20">
        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => e.target.files && setFile(e.target.files[0])} />
        <Upload className="mx-auto mb-2 text-gray-500 group-hover:text-pink-500" />
        <span className="text-gray-400">{file ? file.name : "Clique para selecionar a mídia"}</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 ml-2 uppercase font-bold">Price (ANKR)</label>
          <input type="number" className="w-full bg-black/40 p-4 rounded-xl border border-white/10" value={price} onChange={e => setPrice(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 ml-2 uppercase font-bold">Quantity</label>
          <input type="number" className="w-full bg-black/40 p-4 rounded-xl border border-white/10" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
        </div>
      </div>

      <button onClick={handleMint} disabled={loading} className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-4 rounded-xl font-bold">
        {loading ? <Loader2 className="animate-spin mx-auto" /> : "Mint NFT"}
      </button>
    </div>
  );
};

export default CreateNFTForm;