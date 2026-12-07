import {Grid} from "@/shared/ui-kit";
import {ReactNode} from "react";
import {
  TERMINAL_GRID_COLUMNS,
  TERMINAL_GRID_MIN_HEIGHT,
  TERMINAL_GRID_MIN_WIDTH,
  TERMINAL_GRID_ROWS
} from "@/shared/constants/terminal-grid";

type Props = {
  children: ReactNode;
}

export default function TerminalLayout(props: Props) {
  return (
    // backgroundColor: "#282828"
    <div style={{width: "100%", height: "100svh", padding: "5px", backgroundColor: "#282828", position: "relative", overflow: "auto"}} >
      <Grid
        columns={TERMINAL_GRID_COLUMNS}
        rows={TERMINAL_GRID_ROWS}
        gap="xxs"
        style={{height: "100%", minWidth: TERMINAL_GRID_MIN_WIDTH, minHeight: TERMINAL_GRID_MIN_HEIGHT}}
      >
        {props.children}
      </Grid>
    </div>
  )
}
