import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const projects = [
  {
    title: '🎨 NFT Minting dApp',
    desc: 'dApp minting NFT di testnet Sepolia. Frontend: React + Ethers.js. Smart contract: ERC-721 (Solidity).',
    link: 'https://github.com/rakamh/nft-dapp'
  },
  {
    title: '🪙 Simple ERC-20 Token',
    desc: 'Implementasi token ERC-20 dengan fitur mint, transfer, dan burn. Diuji menggunakan Hardhat.',
    link: 'https://github.com/rakamh/token-project'
  }
];

export default function App(){
  return (
    <div className="min-h-screen px-6 py-12">
      <header className="text-center mb-12">
        <motion.h1 initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-bold" style={{color: 'var(--accent)'}}>
          Raka MH — Web3 Developer
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-sm mt-2" style={{color: 'var(--muted)'}}>Building decentralized apps & smart contracts on Ethereum and beyond</motion.p>
      </header>

      <main className="max-w-4xl mx-auto space-y-12">
        <motion.section initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="p-6 rounded-2xl shadow" style={{backgroundColor:'var(--card)', border:'1px solid rgba(255,255,255,0.03)'}}>
          <h2 className="text-2xl font-semibold mb-4" style={{color:'var(--heading)'}}>Tentang Saya</h2>
          <p className="text-sm" style={{color:'var(--text)'}}>
            Saya adalah fresh graduate yang fokus belajar pengembangan Web3, mencakup React.js, Solidity, dan integrasi smart contract dengan Ethers.js.
            Saya tertarik membangun aplikasi terdesentralisasi yang berdampak positif.
          </p>
        </motion.section>

        <motion.section initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} transition={{delay:0.18}} className="p-6 rounded-2xl shadow" style={{backgroundColor:'var(--card)', border:'1px solid rgba(255,255,255,0.03)'}}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold" style={{color:'var(--heading)'}}>Proyek Web3</h2>
            <span className="text-sm" style={{color:'var(--muted)'}}>2 items</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <motion.div key={i} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay: i*0.08}}>
                <div className="p-4 rounded-lg border border-[#30363d] bg-[#0b1116] card-hover">
                  <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                  <p className="text-sm text-[#8b949e] mb-4">{p.desc}</p>
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-block px-3 py-1 text-sm rounded" style={{color:'var(--accent)', border:'1px solid rgba(88,166,255,0.12)'}}>🔗 Lihat di GitHub</a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} transition={{delay:0.26}} className="p-6 rounded-2xl shadow text-center" style={{backgroundColor:'var(--card)', border:'1px solid rgba(255,255,255,0.03)'}}>
          <h2 className="text-2xl font-semibold mb-4" style={{color:'var(--heading)'}}>Kontak</h2>
          <p style={{color:'var(--text)'}}>Email: <a href="mailto:rakamuttaqinh@gmail.com" className="underline" style={{color:'var(--accent)'}}>rakamuttaqinh@gmail.com</a></p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="mailto:rakamuttaqinh@gmail.com" aria-label="email"><Mail size={24} /></a>
            <a href="https://github.com/rakamh" target="_blank" rel="noreferrer" aria-label="github"><Github size={24} /></a>
            <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer" aria-label="linkedin"><Linkedin size={24} /></a>
          </div>
        </motion.section>
      </main>

      <footer className="text-center mt-12 text-sm" style={{color:'var(--muted)'}}>
        <p>© 2025 Raka MH | Built with ❤️ and Solidity</p>
      </footer>
    </div>
  );
}
