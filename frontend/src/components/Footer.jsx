import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footerstyle">
      
      <div>
      <div>
        <a href="#" className="hover:text-white transition">About | </a>
        <a href="#" className="hover:text-white transition">Careers | </a>
        <a href="#" className="hover:text-white transition">Help | </a>
        <a href="#" className="hover:text-white transition">Legal | </a>
        <a href="#" className="hover:text-white transition">Privacy</a><br/>
      </div>
      
        <div style={{padding:"20px", display:"flex", gap:"15px", justifyContent:"center" , textAlign:"center"}}>
          <a href="#" aria-label="Facebook" className="hover:text-white transition"><Facebook size={18} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-white transition"><Twitter size={18} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-white transition"><Instagram size={18} /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-white transition"><Linkedin size={18} /></a>
          <a href="#" aria-label="YouTube" className="hover:text-white transition"><Youtube size={18} /></a>
        </div>
        <h2 className="logo" style={{paddingTop: "1px", fontSize: "1.8em"}}>
        Go<span className="highlight">Cine</span>
      </h2>
      </div>
    </footer>
  );
}
