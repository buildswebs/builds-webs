"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SearchMotionGraphic.module.css";

const QUERIES = [
  "dentist near me",
  "web design Greater Noida",
  "local SEO agency India",
];

export default function SearchMotionGraphic() {
  const [query, setQuery] = useState("");
  const [isShimmering, setIsShimmering] = useState(false);
  const [showSearching, setShowSearching] = useState(false);

  // Row visibility
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);
  const [showMe, setShowMe] = useState(false);

  // Slots: "slot0" | "slot1" | "slot2"
  const [slotA, setSlotA] = useState<"slot0" | "slot1" | "slot2">("slot0");
  const [slotB, setSlotB] = useState<"slot0" | "slot1" | "slot2">("slot1");
  const [slotMe, setSlotMe] = useState<"slot0" | "slot1" | "slot2">("slot2");

  // User clinic state: "low" | "rise" | "win"
  const [meState, setMeState] = useState<"low" | "rise" | "win">("low");
  const [meText, setMeText] = useState("Page 3");

  // Trail state: "idle" | "on" | "off"
  const [trailState, setTrailState] = useState<"idle" | "on" | "off">("idle");

  // Win badge
  const [showBadge, setShowBadge] = useState(false);

  // Rank number for "Your Business"
  const [rankNum, setRankNum] = useState<number | null>(null);

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    async function runLoop() {
      let qi = 0;
      while (isMountedRef.current) {
        const currentQuery = QUERIES[qi % QUERIES.length];
        qi++;

        // 1. Reset state
        setQuery("");
        setIsShimmering(false);
        setShowSearching(false);
        setShowA(false);
        setShowB(false);
        setShowMe(false);
        setSlotA("slot0");
        setSlotB("slot1");
        setSlotMe("slot2");
        setMeState("low");
        setMeText("Page 3");
        setTrailState("idle");
        setShowBadge(false);
        setRankNum(null);

        await wait(800);
        if (!isMountedRef.current) break;

        // 2. Type query character by character
        for (let i = 0; i < currentQuery.length; i++) {
          if (!isMountedRef.current) break;
          setQuery(currentQuery.slice(0, i + 1));
          await wait(65 + Math.random() * 55);
        }

        await wait(300);
        if (!isMountedRef.current) break;

        // 3. Shimmer + "Searching…" indicator
        setIsShimmering(true);
        setShowSearching(true);
        await wait(1000);
        if (!isMountedRef.current) break;

        setShowSearching(false);
        await wait(100);
        if (!isMountedRef.current) break;

        // 4. Stagger in results
        setShowA(true);
        await wait(220);
        if (!isMountedRef.current) break;

        setShowB(true);
        await wait(220);
        if (!isMountedRef.current) break;

        setShowMe(true);
        await wait(1400);
        if (!isMountedRef.current) break;

        // 5. Rise animation — slide up to rank #1
        setTrailState("on");
        setMeState("rise");
        setSlotMe("slot0");
        setSlotA("slot1");
        setSlotB("slot2");

        await wait(700);
        if (!isMountedRef.current) break;

        // 6. Win state
        setMeText("#1 Result");
        setMeState("win");
        setRankNum(1);

        await wait(400);
        if (!isMountedRef.current) break;
        setTrailState("off");

        await wait(200);
        if (!isMountedRef.current) break;
        setShowBadge(true);

        // 7. Pause before next query loop
        await wait(3800);
        if (!isMountedRef.current) break;

        // Fade out badge before next loop
        setShowBadge(false);
        await wait(400);
      }
    }

    runLoop();

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return (
    <div
      className={styles.card}
      role="region"
      aria-label="Interactive Search Ranking Motion Graphic"
    >
      {/* Search bar */}
      <div className={styles.bar}>
        <svg
          className={styles.searchIcon}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className={styles.queryText}>{query}</span>
        <i className={`${styles.caret} ${isShimmering ? styles.caretHide : ""}`} />
        <div
          className={`${styles.shimmer} ${isShimmering ? styles.shimmerGo : ""}`}
        />
        {showSearching && (
          <span className={styles.searchingDots}>
            <span />
            <span />
            <span />
          </span>
        )}
      </div>

      {/* Results list */}
      <div className={styles.list}>
        {/* Glow Trail */}
        <div
          className={`${styles.trail} ${
            trailState === "on"
              ? styles.trailOn
              : trailState === "off"
              ? styles.trailOff
              : ""
          }`}
        />

        {/* Row: Competitor A */}
        <div
          className={`${styles.row} ${styles[slotA]} ${
            showA ? styles.rowIn : ""
          }`}
        >
          <div className={styles.rowLeft}>
            <span className={styles.rowNum}>1</span>
            <span className={styles.rowTitle}>Competitor A</span>
          </div>
          <span className={styles.rowRank}>Page 1</span>
        </div>

        {/* Row: Competitor B */}
        <div
          className={`${styles.row} ${styles[slotB]} ${
            showB ? styles.rowIn : ""
          }`}
        >
          <div className={styles.rowLeft}>
            <span className={styles.rowNum}>2</span>
            <span className={styles.rowTitle}>Competitor B</span>
          </div>
          <span className={styles.rowRank}>Page 1</span>
        </div>

        {/* Row: Your Business */}
        <div
          className={`${styles.row} ${styles[slotMe]} ${
            showMe ? styles.rowIn : ""
          } ${
            meState === "low"
              ? styles.clinicLow
              : meState === "rise"
              ? styles.clinicRise
              : styles.clinicWin
          }`}
        >
          <div className={styles.rowLeft}>
            {rankNum !== null ? (
              <span className={`${styles.rowNum} ${styles.rowNumWin}`}>
                {rankNum}
              </span>
            ) : (
              <span className={`${styles.rowNum} ${styles.rowNumLow}`}>?</span>
            )}
            <span
              className={`${styles.rowTitle} ${
                meState === "win" ? styles.rowTitleWin : ""
              }`}
            >
              Your Business
            </span>
          </div>
          <span
            className={`${styles.rowRank} ${
              meState === "win" ? styles.rowRankWin : ""
            }`}
          >
            {meText}
          </span>
        </div>

        {/* Win badge overlay */}
        {showBadge && (
          <div className={styles.winBadge}>
            Ranked #1
          </div>
        )}
      </div>

      {/* Footer label */}
      <div className={styles.cardFooter}>
        <span className={styles.footerDot} />
        Powered by BuildsWebs Local SEO
      </div>
    </div>
  );
}
