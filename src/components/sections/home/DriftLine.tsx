/**
 * Two lines of the real service names drifting sideways with the scroll
 * (driven by ScrollStory). Decorative: the services section above carries
 * the same words as real content.
 */
export default function DriftLine({ words }: { words: string[] }) {
  if (!words.length) return null;
  const line = [...words, ...words, ...words];
  return (
    <div className="story-drift" aria-hidden="true">
      {[0, 1].map((r) => (
        <div key={r} className={`story-drift__row${r ? ' story-drift__row--alt' : ''}`}>
          {line.map((w, i) => (
            <span key={i} className="story-drift__word">
              {w}
              <i className="story-drift__dot" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
