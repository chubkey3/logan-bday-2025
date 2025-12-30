'use client'
import { useParams } from "next/navigation";
import suspects from '../data.json'

type Suspects = Record<string, boolean>
import Link from "next/link";

function decode(str: any) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  return decodeURIComponent(escape(atob(str)));
}

export default function Suspect() {
    const params = useParams()
    const code = "GCC9 PC1N 5VUD NZ3F"
    const suspectName = decode(params.id)
    const isMurderer = (suspects as Suspects)[suspectName]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <main style={{ textAlign: 'center', maxWidth: '600px' }}>
        {isMurderer ? (
          <div>
            <h1>🎉 Congratulations! 🎉</h1>
            <p><strong>{suspectName}</strong> is the Murderer!</p>
            <p>As a reward for your hard work and genius detective skills, enjoy one month of <strong>Pass Royale</strong> using the Google Play gift card below:</p>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: '#f0f0f0', padding: '10px', borderRadius: '5px', margin: '20px 0' }}>
              {code}
            </div>
            <p>To view the full solution, click <Link href="https://www.universitygames.com/antarctica-epilogue" target="_blank" style={{ color: '#0070f3' }}>here</Link></p>
            <p>Happy Birthday brotha!</p>
          </div>
        ) : (
          <div>
            <h1>❌ Wrong Guess!</h1>
            <p><strong>{suspectName}</strong> is NOT the Murderer! Try again!</p>
            <Link href="/" style={{ display: 'inline-block', marginTop: '20px', padding: '10px 20px', background: '#0070f3', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>Back to Suspects</Link>
          </div>
        )}
      </main>
    </div>
  );
}
