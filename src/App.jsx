import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import FlexmonsterReact from "react-flexmonster";
import "flexmonster/flexmonster.css";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const pivotRef = useRef(null);
  const chartRef = useRef(null);

  const [selectedYear, setSelectedYear] = useState(2015);


  const report = {
        dataSource: {
            type: "csv",
            filename: "/data/cwurData.csv",
            mapping: {
                world_rank: { type: "number", caption: "World Rank" },
                institution: { type: "string" },
                country: { type: "string" },
                score: { type: "number", caption: "Score" },
                year: { type: "number", caption: "Year" },
            },
        },
        slice: {
            rows: [{ uniqueName: "institution" }],
            columns: [{ uniqueName: "[Measures]" }],
            measures: [
                { uniqueName: "world_rank", aggregation: "min" },
                {
                    uniqueName: "year",
                    aggregation: "none",
                    filter: { members: [`year.[${selectedYear}]`] },
                },
            ],
            flatOrder: ["institution", "world_rank"],
        },
        options: {
            grid: { type: "flat", showGrandTotals: "off" },
        },
}

  return (
    <>
      <FlexmonsterReact
          ref={pivotRef}
          toolbar={true}
          report={report}
          width="100%"
          height="100%"
          //reportcomplete={createChart}
      />
      
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
