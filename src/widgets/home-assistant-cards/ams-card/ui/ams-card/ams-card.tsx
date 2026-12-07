import {Card} from "@/shared/ui-kit";
import {AmsTray} from "../../types/types";
import styles from "./ams-card.module.scss";

type Props = {
  trays: AmsTray[],
  stackCount: number,
}

// Geometry of the AMS 2 Pro images on their 700 × 360 canvas, taken from ha-bambulab-cards
const WIDTH = 700;
const HEIGHT = 360;
// The housing without the transparent margins around it
const VIEW_BOX = "60 0 580 360";
const LABEL_TOP = 268;
const CENTERS = [155.75, 284.5, 414.25, 542.75];
const SPOOL_WIDTH = 101;
const SPOOL_HEIGHT = 265;
const SPOOL_TOP = 19;
const RIM = SPOOL_WIDTH * 0.075;
const BAND_CENTER = 150;
const ACTIVE_PADDING = 6;

// The spool fades into the dark housing below the window
const FADE_STOPS: [number, number][] = [
  [0, 1],
  [140 / 360, 1],
  [160 / 360, 0.627],
  [180 / 360, 0.251],
  [190 / 360, 0.251],
  [260 / 360, 0.125],
  [330 / 360, 0],
  [1, 0],
];

const bandHeight = (tray: AmsTray) => {
  const fill = tray.remain < 0 ? 0.95 : 0.2 + (tray.remain / 100) * 0.75;
  return SPOOL_HEIGHT * Math.min(0.9, fill);
}

export default function AmsCard(props: Props) {
  return (
    <Card stackCount={props.stackCount} padding="sm">
      <svg viewBox={VIEW_BOX} preserveAspectRatio="xMidYMid slice" className={styles["art"]}>
        <defs>
          <pattern id="ams-hatch" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="2" height="4" fill="#000000" fillOpacity="0.5"/>
          </pattern>
          <linearGradient id="ams-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={HEIGHT}>
            {FADE_STOPS.map(([offset, opacity]) => (
              <stop key={offset} offset={offset} stopColor="#ffffff" stopOpacity={opacity}/>
            ))}
          </linearGradient>
          <mask id="ams-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
            <rect width={WIDTH} height={HEIGHT} fill="url(#ams-fade)"/>
          </mask>
        </defs>
        <image href="/printers/ams-2-pro.webp" width={WIDTH} height={HEIGHT}/>
        <g mask="url(#ams-mask)">
          {props.trays.map((tray, index) => {
            if (tray.empty)
              return null;

            const left = CENTERS[index] - SPOOL_WIDTH / 2;
            const height = bandHeight(tray);

            return (
              <g key={index}>
                <rect x={left} y={SPOOL_TOP} width={RIM} height={SPOOL_HEIGHT} fill="#d4d4d4"/>
                <rect x={left + SPOOL_WIDTH - RIM} y={SPOOL_TOP} width={RIM} height={SPOOL_HEIGHT} fill="#d4d4d4"/>
                <rect x={left + RIM} y={BAND_CENTER - height / 2} width={SPOOL_WIDTH - RIM * 2} height={height} fill={tray.color}/>
                <rect x={left + RIM} y={BAND_CENTER - height / 2} width={SPOOL_WIDTH - RIM * 2} height={height} fill="url(#ams-hatch)"/>
              </g>
            )
          })}
        </g>
        <image href="/printers/ams-2-pro-mech.png" width={WIDTH} height={HEIGHT}/>
        <image href="/printers/ams-2-pro-brand.png" width={WIDTH} height={HEIGHT}/>
        {props.trays.map((tray, index) => tray.active && (
          <rect
            key={index}
            className={styles["active"]}
            x={CENTERS[index] - SPOOL_WIDTH / 2 - ACTIVE_PADDING}
            y={SPOOL_TOP - ACTIVE_PADDING}
            width={SPOOL_WIDTH + ACTIVE_PADDING * 2}
            height={SPOOL_HEIGHT + ACTIVE_PADDING * 2}
            rx={12}
          />
        ))}
        {props.trays.map((tray, index) => (
          <g key={index}>
            <text x={CENTERS[index]} y={LABEL_TOP} className={styles["type"]}>
              {tray.empty ? "Empty" : tray.type}
            </text>
            {!tray.empty && tray.remain >= 0 && (
              <text x={CENTERS[index]} y={LABEL_TOP + 30} className={styles["remain"]}>
                {tray.remain}%
              </text>
            )}
          </g>
        ))}
      </svg>
    </Card>
  )
}
