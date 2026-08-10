import { useProgress } from "@react-three/drei";
import { usePlay } from "../contexts/Play";

export const Overlay = () => {
  const { progress } = useProgress();
  const { play, end, setPlay, hasScroll } = usePlay();

  const handleStart = () => {
    // Start animation / scene
    setPlay(true);
  };

  return (
    <div
      className={`overlay ${play && !end ? "overlay--disable" : ""}
      ${hasScroll ? "overlay--scrolled" : ""}`}
    >
      <div
        className={`loader ${progress === 100 ? "loader--disappear" : ""}`}
      />

      {progress === 100 && (
        <div className={`intro ${play ? "intro--disappear" : ""}`}>
          <h1 className="logo">
            Heyy..
            <div className="spinner">
              <div className="spinner__image" />
            </div>
          </h1>

          <p className="intro__scroll">
            <pre>            Scroll to begin the journey...thoda slow scroll krna..aur haan... advance me happy birthday..✨ 
            iff accha lage to please don't forget to smile...
            </pre>
          </p>

          <button
            className="explore"
            onClick={handleStart}
          >
            Start..
          </button>
        </div>
      )}

      <div className={`outro ${end ? "outro--appear" : ""}`}>
        <pre className="outro__text">{`Bass all this end here... \n I hope you liked it...and it would had made your birthday a little more special...\n Once Again wish you a very specail happy birthday.. \n and bass last pakkaa....keep smiling yarr..just smile...❤️✨`}
        </pre>
      </div>
    </div>
  );
};
