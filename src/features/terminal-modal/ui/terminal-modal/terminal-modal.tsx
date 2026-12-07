import {ModalContext} from "@/shared/contexts/modal-context";
import {ReactNode} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {Grid, ModalBackground} from "@/shared/ui-kit";
import {
  TERMINAL_GRID_COLUMNS,
  TERMINAL_GRID_MIN_HEIGHT,
  TERMINAL_GRID_MIN_WIDTH,
  TERMINAL_GRID_ROWS
} from "@/shared/constants/terminal-grid";

const AMINATION_DURATION = 0.1;
const ANIMATION_DELAY = 0.2;

type Props = {
  children: ReactNode;
  isOpen: boolean;
  close: () => void;
}

export default function TerminalModal(props: Props) {
  return (
    <ModalContext.Provider value={{isOpen: props.isOpen, close: props.close}}>
      <AnimatePresence>
        {props.isOpen && (
          <ModalBackground duration={AMINATION_DURATION}>
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 100}}
              exit={{opacity: 0}}
              transition={{duration: AMINATION_DURATION}}
              style={{height: "100%", overflow: "auto"}}
            >
              <Grid
                columns={TERMINAL_GRID_COLUMNS}
                rows={TERMINAL_GRID_ROWS}
                gap="xxs"
                style={{height: "100%", minWidth: TERMINAL_GRID_MIN_WIDTH, minHeight: TERMINAL_GRID_MIN_HEIGHT}}
              >
                {props.children}
              </Grid>
            </motion.div>
          </ModalBackground>
        )}
      </AnimatePresence>
    </ModalContext.Provider>
  )
}
