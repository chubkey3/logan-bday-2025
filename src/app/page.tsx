'use client'
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import suspects from './data.json'

type Suspects = Record<string, boolean>
function encode(str: string) {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}



export default function Home() {
  const [lastClickTime, setLastClickTime] = useState<number | null>(null);
  const [clickedSuspects, setClickedSuspects] = useState<Set<string>>(new Set());
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const storedLastClick = localStorage.getItem('lastClickTime');
    if (storedLastClick) {
      setLastClickTime(parseInt(storedLastClick));
    }
    const storedClicked = localStorage.getItem('clickedSuspects');
    if (storedClicked) {
      const clicked = new Set<string>(JSON.parse(storedClicked) as string[]);
      setClickedSuspects(clicked);
      setCounter(clicked.size);
    }
  }, []);

  const isOnCooldown = lastClickTime ? (Date.now() - lastClickTime < 5 * 60 * 1000) : false;
  const remainingMinutes = lastClickTime ? Math.ceil((5 * 60 * 1000 - (Date.now() - lastClickTime)) / 60000) : 0;

  const redirect = (key: string) => {
    window.location.href = "/" + encode(key)
  }

  const handleClick = (key: string) => {
    if (isOnCooldown) return;
    const newClicked = new Set(clickedSuspects);
    newClicked.add(key);
    setClickedSuspects(newClicked);
    setCounter(newClicked.size);
    localStorage.setItem('clickedSuspects', JSON.stringify([...newClicked]));
    const now = Date.now();
    setLastClickTime(now);
    localStorage.setItem('lastClickTime', now.toString());
    redirect(key);
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Death in Antarctica 🧊🩸</h1>
        <p>Who is the murderer? Click on a suspect to find out!</p>
        <p>Suspects clicked: {counter}</p>
        {isOnCooldown ? (
          <p>On cooldown for {remainingMinutes} more minutes</p>
        ) : (
          <p>Ready to click</p>
        )}
        <div className={styles.suspects}>
          {Object.entries(suspects).map(([name, isMurderer]) => (
            <button key={name} className={styles.suspectButton} onClick={() => handleClick(name)} disabled={isOnCooldown}>{name}</button>
          ))}
        </div>
      </main>
    </div>
  );
}
