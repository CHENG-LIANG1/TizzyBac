"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import { releases, type Release, type ReleaseType } from "./discography";

type Filter = "all" | ReleaseType;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "studio", label: "錄音室" },
  { value: "live", label: "現場" },
  { value: "ep", label: "EP" },
];

const waveform = Array.from({ length: 116 }, (_, index) => {
  const wave = Math.sin(index * 0.73) * 13 + Math.cos(index * 0.21) * 9;
  return Math.max(4, Math.round(Math.abs(wave) + (index % 7) * 1.8));
});

function Waveform({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "waveform waveform--compact" : "waveform"} aria-hidden="true">
      {waveform.map((height, index) => (
        <i
          key={index}
          className={index > 48 && index < 72 ? "is-lit" : undefined}
          style={{ "--bar-height": `${height}px` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function AlbumCard({ release, open, onToggle }: { release: Release; open: boolean; onToggle: () => void }) {
  return (
    <article className={`album-card${open ? " is-open" : ""}`}>
      <div className="album-stage">
        <div className="album-inner">
          <button className="album-face album-front" type="button" onClick={onToggle} aria-expanded={open}>
            <Image src={release.cover} alt={`${release.title} 專輯封面`} width={900} height={900} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 33vw, 25vw" unoptimized />
            <span className="cover-action">展開曲目 <b aria-hidden="true">↗</b></span>
          </button>
          <div className="album-face album-back" aria-hidden={!open}>
            <button className="back-button" type="button" onClick={onToggle}>← 返回封面</button>
            <ol className="track-list">
              {release.tracks.map((track, index) => (
                <li key={`${release.id}-${track.title}-${index}`}>
                  <span className="track-no">{String(index + 1).padStart(2, "0")}</span>
                  <span className="track-title">{track.title}</span>
                  <span className="track-time">{track.duration}</span>
                </li>
              ))}
            </ol>
            <div className="album-links">
              <a href={release.musicUrl} target="_blank" rel="noreferrer">APPLE MUSIC ↗</a>
              {release.videoUrl && <a href={release.videoUrl} target="_blank" rel="noreferrer">OFFICIAL VIDEO ↗</a>}
            </div>
          </div>
        </div>
      </div>
      <div className="album-meta">
        <span>{release.year}</span>
        <span className="meta-rule" />
        <span>{release.typeLabel}</span>
      </div>
      <h3>{release.title}</h3>
    </article>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openRelease, setOpenRelease] = useState<number | null>(null);
  const visibleReleases = useMemo(
    () => releases.filter((release) => filter === "all" || release.type === filter),
    [filter],
  );

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setOpenRelease(null);
  };

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="回到首頁">TIZZY BAC</a>
        <nav aria-label="主要導覽">
          <a href="#albums">ALBUMS</a><span>/</span>
          <a href="#timeline">TIMELINE</a><span>/</span>
          <a href="#about">ABOUT</a>
        </nav>
        <a className="official-link" href="https://www.youtube.com/user/tizzybacvideo" target="_blank" rel="noreferrer">OFFICIAL ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>在末日以前，<span>把名字說出口</span></h1>
          <p>一份沿著鋼琴、鼓與低音前進的作品檔案。從 2003 到現在，翻開每一張唱片，也翻開那些我們還沒說完的話。</p>
          <a className="primary-action" href="#albums">翻開專輯 <span aria-hidden="true">↓</span></a>
          <small>A FAN-MADE DISCOGRAPHY · 2003—2026</small>
        </div>
        <div className="hero-release">
          <a href="https://music.apple.com/tw/album/6794317565" target="_blank" rel="noreferrer" aria-label="在 Apple Music 開啟說出我的名字 Acoustic Live">
            <span className="hero-frame" aria-hidden="true" />
            <Image src={releases[0].cover} alt="說出我的名字 Acoustic Live 專輯封面" width={1200} height={1200} loading="eager" sizes="(max-width: 760px) 90vw, 42vw" unoptimized />
          </a>
          <div className="hero-release-meta"><span>NEW RELEASE · 2026</span><strong>說出我的名字<br />(Acoustic Live)</strong></div>
        </div>
      </section>

      <section className="hero-wave" aria-label="作品年份 2003 至 2026">
        <span>2003</span><Waveform /><span>2026</span>
      </section>

      <section className="latest" aria-labelledby="latest-title">
        <div><h2 id="latest-title">最新專輯</h2><span className="short-rule" /></div>
        <p>時間持續往前，我們也持續寫歌。<br />從完整錄音室專輯，到重新編排的現場版本，作品仍在發生。</p>
        <a href="#albums">瀏覽所有專輯 →</a>
        <figure><Image src="https://www.bin-music.com.tw/album/news/6511ad2ce86b0%2Btcw1200h675.jpg" alt="Tizzy Bac 現場演出" width={1200} height={675} loading="eager" sizes="(max-width: 760px) 100vw, 40vw" unoptimized /><figcaption>LIVE / PIANO / BASS / DRUMS</figcaption></figure>
      </section>

      <section className="albums-section" id="albums" aria-labelledby="albums-title">
        <div className="catalog-wave"><span>00:00</span><Waveform compact /><span>04:37</span></div>
        <div className="section-heading">
          <div><h2 id="albums-title">專輯檔案</h2><span>STUDIO ALBUMS / LIVE / EP</span></div>
          <p>點擊封面展開曲目。有官方影像的作品，會帶你前往原始頻道。</p>
          <div className="filters" role="group" aria-label="依作品類型篩選">
            {filters.map((item) => (
              <button key={item.value} type="button" className={filter === item.value ? "is-active" : ""} onClick={() => changeFilter(item.value)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="album-grid">
          {visibleReleases.map((release) => (
            <AlbumCard key={release.id} release={release} open={openRelease === release.id} onToggle={() => setOpenRelease(openRelease === release.id ? null : release.id)} />
          ))}
        </div>
      </section>

      <section className="timeline-section" id="timeline" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="sr-only">Tizzy Bac 作品時間軸</h2>
        <div className="timeline-line"><Waveform compact /></div>
        <div className="timeline-items">
          <div><strong>1999</strong><span>成團</span></div>
          <div><strong>2003</strong><span>首張專輯</span></div>
          <div className="rose"><strong>2018</strong><span>知人</span></div>
          <div><strong>2025</strong><span>說出我的名字</span></div>
          <div><strong>2026</strong><span>Acoustic Live</span></div>
        </div>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">二十六年，<br />仍在路上</h2>
        <div className="about-copy">
          <p>Tizzy Bac 成立於 1999 年，以鋼琴為旋律主軸，把生活裡的困惑、愛與失去寫成一首首誠實的歌。這裡不播放或儲存音樂，只整理作品，並指向樂團與發行方的官方頁面。</p>
          <div>
            <a href="https://www.youtube.com/user/tizzybacvideo" target="_blank" rel="noreferrer">官方 YouTube ↗</a>
            <a href="https://www.bin-music.com.tw/artist/Tizzy_Bac" target="_blank" rel="noreferrer">相信音樂 ↗</a>
            <a href="https://music.apple.com/tw/artist/tizzy-bac/308554746" target="_blank" rel="noreferrer">Apple Music ↗</a>
          </div>
        </div>
        <figure><Image src="https://www.bin-music.com.tw/album/news/67330ef820521%2Btcw1200h675.jpeg" alt="Tizzy Bac 二十五週年現場" width={1200} height={675} sizes="28vw" unoptimized /></figure>
      </section>

      <footer><a href="#top">TIZZY BAC</a><span /> <p>UNOFFICIAL FAN ARCHIVE · MUSIC BELONGS TO ITS RESPECTIVE OWNERS.</p></footer>
    </main>
  );
}
