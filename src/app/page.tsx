// app/youtube/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "youtube",
  title: "YouTube — Hassan",
  heroTitle: "Welcome to Hassan's YouTube",
  videos: [
    {
      title: "Learn Next.js with Hassan",
      channel: "Hassan Dev",
      views: "120K views",
      img: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg"
    },
    {
      title: "Hassan's Top 10 UI Designs",
      channel: "Hassan UI",
      views: "95K views",
      img: "https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg"
    },
    {
      title: "Build a Website like Hassan",
      channel: "Code with Hassan",
      views: "60K views",
      img: "https://img.youtube.com/vi/3JZ_D3ELwOQ/mqdefault.jpg"
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-white border-b sticky top-0 z-50">
    <div className="flex items-center justify-between px-6 py-3">
      <div className="flex items-center gap-2">
        <span className="text-red-600 text-2xl font-bold">▶</span>
        <h1 className="text-xl font-bold">YouTube Hassan</h1>
      </div>
      <input
        type="text"
        placeholder="Search Hassan"
        className="px-3 py-2 border rounded-md w-1/2"
      />
      <div className="flex gap-6 text-xl">
        <span>🔔</span>
        <span>📺</span>
        <span>👤</span>
      </div>
    </div>
  </header>
);

const Sidebar: React.FC = () => (
  <aside className="w-60 bg-white border-r min-h-screen p-4 text-sm">
    <nav className="flex flex-col gap-3">
      <a href="#" className="font-medium">🏠 Home</a>
      <a href="#">🔥 Explore</a>
      <a href="#">📺 Subscriptions</a>
      <a href="#">🎵 Music</a>
      <a href="#">🎮 Gaming</a>
    </nav>
  </aside>
);

const VideoCard: React.FC<{
  title: string;
  channel: string;
  views: string;
  img: string;
}> = ({ title, channel, views, img }) => (
  <div className="w-full">
    <img src={img} alt={title} className="w-full rounded-lg" />
    <div className="mt-2">
      <p className="font-medium line-clamp-2">{title}</p>
      <p className="text-sm text-gray-600">{channel}</p>
      <p className="text-xs text-gray-500">{views}</p>
    </div>
  </div>
);

const Feed: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 bg-gray-50">
    {config.videos.map((v, i) => (
      <VideoCard key={i} {...v} />
    ))}
  </main>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t mt-6">
    <div className="max-w-6xl mx-auto px-6 py-6 text-xs text-gray-500 flex flex-wrap gap-4 justify-center">
      <a href="#">About Hassan</a>
      <a href="#">Press</a>
      <a href="#">Copyright</a>
      <a href="#">Contact</a>
      <p>© {new Date().getFullYear()} YouTube Hassan</p>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <Feed config={config} />
        <Footer />
      </div>
    </div>
  );
}
