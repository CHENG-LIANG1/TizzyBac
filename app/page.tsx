"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { releases, type Release, type ReleaseType } from "./discography";

type Filter = "all" | ReleaseType;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "studio", label: "錄音室" },
  { value: "live", label: "現場" },
  { value: "ep", label: "EP" },
];

const heroCover =
  releases.find((release) => release.year === "2006")?.cover ?? releases[0].cover;

const marqueeWords = [
  "黑色氣球", "公路", "煙", "TIZZY BAC", "DISCOGRAPHY", "2003—2026",
  "黑色氣球", "公路", "煙", "TIZZY BAC", "DISCOGRAPHY", "2003—2026",
];

const lyricSelections = [
  {
    title: "You'll See",
    lines: ["多年時光都溫柔經過", "笑著淚流"],
    year: "2006",
    album: "我想你會變成這樣都是我害的",
    musicUrl: "https://music.apple.com/tw/album/1373203699",
  },
  {
    title: "我又再度依戀上昨天",
    lines: ["快樂有雙翅膀", "只觸到荒涼"],
    year: "2006",
    album: "我想你會變成這樣都是我害的",
    musicUrl: "https://music.apple.com/tw/album/1373203699",
  },
  {
    title: "瘋狂的豬",
    lines: ["Time passes me by", "有愛，可以解決所有困難"],
    year: "2006",
    album: "我想你會變成這樣都是我害的",
    musicUrl: "https://music.apple.com/tw/album/1373203699",
  },
  {
    title: "Sideshow Bob",
    lines: ["沉默是我的心意", "只是有些夢想遺失了"],
    year: "2006",
    album: "我想你會變成這樣都是我害的",
    musicUrl: "https://music.apple.com/tw/album/1373203699",
  },
  {
    title: "季後賽",
    lines: ["自由且寂寞", "走散也是一種承諾"],
    year: "2009",
    album: "如果看見地獄，我就不怕魔鬼",
    musicUrl: "https://music.apple.com/tw/album/1388258063",
  },
];

const members = [
  {
    name: "陳惠婷",
    role: "VOCAL / PIANO / 詞曲",
    note: "樂團的創作核心。鋼琴是 Tizzy Bac 的旋律主軸，那些誠實到近乎殘忍的詞句，大多出自她手。",
  },
  {
    name: "許哲毓",
    role: "BASS / 1999—2018",
    note: "永遠的貝斯手。2018 年初病逝，《知人》裡留下了他最後的樂音——低音聲部從未缺席。",
    memorial: true,
  },
  {
    name: "林前源",
    role: "DRUMS / 2003 加入",
    note: "2003 年接替鄭凱成為鼓手。沒有吉他的編制裡，他的鼓是推著鋼琴往前走的另一台引擎。",
  },
];

const milestones: { year: string; title: string; note: string; dim?: boolean }[] = [
  { year: "1999", title: "台北成團", note: "12 月，陳惠婷與許哲毓組成 Tizzy Bac——一支沒有吉他的搖滾樂團。" },
  { year: "2000", title: "春天吶喊首演", note: "成團後的首次正式演出，從墾丁的風裡開始。" },
  { year: "2002", title: "海洋音樂祭 海洋大賞", note: "拿下第 3 屆貢寮國際海洋音樂祭最高獎項。" },
  { year: "2003", title: "首張專輯 × 金曲入圍", note: "《甚麼事都叫我分心》發行，林前源加入；入圍第 15 屆金曲獎最佳樂團。" },
  { year: "2005", title: "登上 FUJI ROCK", note: "受邀前往日本富士音樂季演出。" },
  { year: "2007", title: "金曲獎 最佳專輯製作人", note: "以《我想你會變成這樣都是我害的》獲第 18 屆金曲獎。" },
  { year: "2013", title: "《易碎物》之後，休團", note: "第五張專輯宣傳結束後宣布休團，團員各自遠行。", dim: true },
  { year: "2018", title: "哲毓離世 ×《知人》", note: "1 月，貝斯手許哲毓病逝，時年 39 歲。九個月後，樂團帶著他的錄音完成第六張專輯。", dim: true },
  { year: "2020", title: "TB20 二十週年", note: "「鐵之貝克 XX」與「遺珠的報復」兩場演唱會，清點二十年。" },
  { year: "2025", title: "《說出我的名字》巡迴", note: "第八張專輯發行，巡迴走過台北、台中、廈門、上海、深圳等城市。" },
  { year: "2026", title: "六度叩關金曲", note: "以《說出我的名字》第六度入圍金曲獎最佳樂團；Acoustic Live 最終場落腳 SUB LIVE。" },
];

const tours: { year: string; title: string; note: string }[] = [
  { year: "2026", title: "Acoustic Live 最終限定場", note: "台北 SUB LIVE · 不插電編制的告別場，現場實況收錄為同名專輯" },
  { year: "2025—26", title: "《說出我的名字》巡迴演唱會", note: "台北 · 台中「Sit Down Please」特別場 · 廈門 · 上海 · 深圳等" },
  { year: "2020", title: "鐵之貝克 XX · 20 週年演唱會", note: "三十首歌的完整清點，後收錄為現場專輯《鐵之貝克 XX》" },
  { year: "2020", title: "TB20-20：遺珠的報復", note: "專唱冷門曲目的加演場——被時間落下的歌，一首首撿回來" },
  { year: "2007", title: "《聊聊吧》Unplugged 不插電", note: "十八首不插電現場，鋼琴、貝斯、鼓最赤裸的樣子" },
];

function Balloons() {
  return (
    <div className="balloons" aria-hidden="true">
      <i className="balloon balloon--a" />
      <i className="balloon balloon--b" />
      <i className="balloon balloon--c" />
      <i className="balloon balloon--d" />
      <i className="balloon balloon--e" />
    </div>
  );
}

function CoverArt({ release, priority = false }: { release: Release; priority?: boolean }) {
  return (
    <span className="cover-art">
      <Image
        src={release.cover}
        alt={`${release.title} 專輯封面`}
        width={900}
        height={900}
        sizes="(max-width: 760px) 90vw, 40vw"
        loading={priority ? "eager" : "lazy"}
        unoptimized
      />
    </span>
  );
}

function SceneOverlay({ release, index, onClose }: { release: Release; index: number; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="scene" role="dialog" aria-modal="true" aria-label={`${release.title} 曲目`}>
      <button className="scene-backdrop" type="button" onClick={onClose} aria-label="關閉" />
      <div className="scene-panel">
        <div className="scene-cover">
          <CoverArt release={release} priority />
          <span className="scene-scratch" aria-hidden="true" />
        </div>
        <div className="scene-info">
          <header className="scene-head">
            <span className="scene-no">SCENE {String(index + 1).padStart(2, "0")}</span>
            <h3>{release.title}</h3>
            <p>
              {release.year} · {release.typeLabel} · {release.tracks.length} TRACKS
            </p>
          </header>
          <ol className="scene-tracks">
            {release.tracks.map((track, trackIndex) => (
              <li key={`${release.id}-${track.title}-${trackIndex}`}>
                <span className="track-no">{String(trackIndex + 1).padStart(2, "0")}</span>
                <span className="track-title">{track.title}</span>
                <span className="track-dots" aria-hidden="true" />
                <span className="track-time">{track.duration}</span>
              </li>
            ))}
          </ol>
          <footer className="scene-links">
            <a href={release.musicUrl} target="_blank" rel="noreferrer">APPLE MUSIC ↗</a>
            {release.videoUrl && (
              <a href={release.videoUrl} target="_blank" rel="noreferrer">OFFICIAL VIDEO ↗</a>
            )}
            <button type="button" onClick={onClose}>關閉 ✕</button>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const visibleReleases = useMemo(
    () => releases.filter((release) => filter === "all" || release.type === filter),
    [filter],
  );

  const activeRelease = useMemo(
    () => releases.find((release) => release.id === activeId) ?? null,
    [activeId],
  );
  const activeIndex = activeRelease ? releases.indexOf(activeRelease) : 0;
  const hoveredRelease = useMemo(
    () => releases.find((release) => release.id === hoveredId) ?? null,
    [hoveredId],
  );

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setHoveredId(null);
  };

  const movePreview = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const el = previewRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${event.clientX + 32}px, ${event.clientY - 140}px, 0)`;
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="回到首頁">TIZZY BAC</a>
        <nav aria-label="主要導覽">
          <a href="#index">作品索引</a><span>/</span>
          <a href="#lyrics">歌詞</a><span>/</span>
          <a href="#history">歷程</a><span>/</span>
          <a href="#members">團員</a><span>/</span>
          <a href="#about">關於</a>
        </nav>
        <a className="official-link" href="https://music.apple.com/tw/artist/tizzy-bac/308554746" target="_blank" rel="noreferrer">APPLE MUSIC ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true">
          <Image src={heroCover} alt="" fill sizes="100vw" priority unoptimized />
        </div>
        <Balloons />
        <div className="hero-copy">
          <span className="hero-kicker">A FAN-MADE ARCHIVE · EST. 1999 · 2003—2026</span>
          <h1>
            我想你會變成這樣，
            <span>都是我害的。</span>
          </h1>
          <p>
            公路盡頭的煙、握不住的黑色氣球——以 2006 年那張專輯的色調為底片，
            收藏 Tizzy Bac 二十三年的全部作品。
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#index">進入作品索引 <span aria-hidden="true">↓</span></a>
            <span className="hero-note">{releases.length} RELEASES · STUDIO / LIVE / EP</span>
          </div>
        </div>
        <span className="hero-scroll" aria-hidden="true">SCROLL</span>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marqueeWords.map((word, index) => (
            <span key={index}>{word}<b>·</b></span>
          ))}
        </div>
      </div>

      <section className="index-section" id="index" aria-labelledby="index-title">
        <div className="section-heading">
          <div>
            <h2 id="index-title">作品索引</h2>
            <span>INDEX OF SCENES · 點擊任一列展開曲目</span>
          </div>
          <div className="filters" role="group" aria-label="依作品類型篩選">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                className={filter === item.value ? "is-active" : ""}
                onClick={() => changeFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="release-list" onMouseMove={movePreview}>
          {visibleReleases.map((release) => {
            const sceneIndex = releases.indexOf(release);
            return (
              <button
                key={release.id}
                type="button"
                className="release-row"
                onClick={() => { setHoveredId(null); setActiveId(release.id); }}
                onMouseEnter={() => setHoveredId(release.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-haspopup="dialog"
              >
                <span className="row-no">{String(sceneIndex + 1).padStart(2, "0")}</span>
                <span className="row-year">{release.year}</span>
                <span className="row-title">{release.title}</span>
                <span className="row-type">{release.typeLabel}</span>
                <span className="row-arrow" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>

        <div
          ref={previewRef}
          className={`hover-preview${hoveredRelease ? " is-visible" : ""}`}
          aria-hidden="true"
        >
          {hoveredRelease && <CoverArt release={hoveredRelease} />}
        </div>
      </section>

      <section className="lyrics-section" id="lyrics" aria-labelledby="lyrics-title">
        <div className="section-heading">
          <div>
            <h2 id="lyrics-title">歌詞選段</h2>
            <span>SELECTED LINES · 五首歌，五個仍留在心裡的句子</span>
          </div>
          <p>像翻開一頁寫滿鉛筆記號的歌詞本，讓那些沒有說完的話暫時停在這裡。</p>
        </div>

        <div className="lyric-grid">
          {lyricSelections.map((lyric, index) => (
            <article className="lyric-card" key={lyric.title}>
              <span className="lyric-cue">
                TAKE {String(index + 1).padStart(2, "0")} · {lyric.year}
              </span>
              <blockquote>
                <p>
                  {lyric.lines.map((line, lineIndex) => (
                    <span className="lyric-line" key={line}>
                      {lineIndex === 0 && "「"}
                      {line}
                      {lineIndex === lyric.lines.length - 1 && "」"}
                    </span>
                  ))}
                </p>
              </blockquote>
              <div className="lyric-meta">
                <div>
                  <cite>{lyric.title}</cite>
                  <span>《{lyric.album}》</span>
                </div>
                <a
                  href={lyric.musicUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`在 Apple Music 聆聽 ${lyric.title}`}
                >
                  LISTEN ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="history-section" id="history" aria-labelledby="history-title">
        <div className="section-heading">
          <div>
            <h2 id="history-title">成長歷程</h2>
            <span>MILESTONES · 1999—2026</span>
          </div>
          <p>從春天吶喊的海風，到金曲獎的舞台——二十七年，一條不算平坦的公路。</p>
        </div>
        <ol className="milestone-list">
          {milestones.map((item) => (
            <li key={item.year} className={item.dim ? "is-dim" : undefined}>
              <span className="milestone-year">{item.year}</span>
              <span className="milestone-dot" aria-hidden="true" />
              <div className="milestone-body">
                <strong>{item.title}</strong>
                <p>{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="members-section" id="members" aria-labelledby="members-title">
        <div className="section-heading">
          <div>
            <h2 id="members-title">團員</h2>
            <span>THE BAND · 沒有吉他的三人編制</span>
          </div>
        </div>
        <div className="member-grid">
          {members.map((member, index) => (
            <article key={member.name} className={`member-card${member.memorial ? " is-memorial" : ""}`}>
              <span className="member-no">{String(index + 1).padStart(2, "0")}</span>
              <h3>{member.name}</h3>
              <span className="member-role">{member.role}</span>
              <p>{member.note}</p>
              {member.memorial && <span className="member-memorial">IN MEMORIAM</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="tours-section" id="live" aria-labelledby="tours-title">
        <div className="section-heading">
          <div>
            <h2 id="tours-title">現場</h2>
            <span>ON THE ROAD · 重要演出與巡迴</span>
          </div>
        </div>
        <ol className="tour-list">
          {tours.map((tour) => (
            <li key={tour.title} className="tour-row">
              <span className="tour-year">{tour.year}</span>
              <span className="tour-title">{tour.title}</span>
              <span className="tour-note">{tour.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">氣球放了，<br />歌還在。</h2>
        <div className="about-copy">
          <p>
            Tizzy Bac 成立於 1999 年，以鋼琴為旋律主軸，把生活裡的困惑、愛與失去寫成一首首誠實的歌。
            這裡不播放或儲存音樂，只整理作品，並指向樂團與發行方的官方頁面。
          </p>
          <div>
            <a href="https://www.youtube.com/user/tizzybacvideo" target="_blank" rel="noreferrer">官方 YouTube ↗</a>
            <a href="https://www.bin-music.com.tw/artist/Tizzy_Bac" target="_blank" rel="noreferrer">相信音樂 ↗</a>
            <a href="https://music.apple.com/tw/artist/tizzy-bac/308554746" target="_blank" rel="noreferrer">Apple Music ↗</a>
          </div>
        </div>
      </section>

      <footer>
        <a href="#top">TIZZY BAC</a>
        <span />
        <p>UNOFFICIAL FAN ARCHIVE · MUSIC BELONGS TO ITS RESPECTIVE OWNERS.</p>
      </footer>

      {activeRelease && (
        <SceneOverlay release={activeRelease} index={activeIndex} onClose={() => setActiveId(null)} />
      )}
    </main>
  );
}
