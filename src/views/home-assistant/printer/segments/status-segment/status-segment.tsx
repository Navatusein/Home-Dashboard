import {Flex, ResponsiveToggler} from "@/shared/ui-kit";
import {StatusCard} from "@/widgets/home-assistant-cards/status-card";
import {mdiClockEnd, mdiLayersTriple, mdiPercent, mdiPrinter3d, mdiTimerSand} from "@mdi/js";
import {useEntity} from "@/shared/hooks/use-entity";
import {formatDuration} from "@/shared/helpers/format-duration";
import {formatTime} from "@/shared/helpers/format-time";
import {printStatusTextTransformer} from "../../helpers/print-status";

export default function StatusSegment() {
  const totalLayers = useEntity("sensor.navatusein_p2s_total_layer_count");

  return (
    <ResponsiveToggler breakpoint="sm" hide>
      <Flex justify="space-around">
        <StatusCard
          icon={mdiPrinter3d}
          iconColor="blue"
          title="Status"
          entity="sensor.navatusein_p2s_print_status"
          textTransformer={printStatusTextTransformer}
        />
        <StatusCard
          icon={mdiPercent}
          iconColor="green"
          title="Progress"
          entity="sensor.navatusein_p2s_print_progress"
        />
        <StatusCard
          icon={mdiLayersTriple}
          iconColor="teal"
          title="Layer"
          entity="sensor.navatusein_p2s_current_layer"
          textTransformer={(state) => `${state} / ${totalLayers.state}`}
        />
        <StatusCard
          icon={mdiTimerSand}
          iconColor="orange"
          title="Remaining"
          entity="sensor.navatusein_p2s_remaining_time"
          textTransformer={(state) => formatDuration(Number(state) * 60)}
          unit=""
        />
        <StatusCard
          icon={mdiClockEnd}
          iconColor="purple"
          title="Finish"
          entity="sensor.navatusein_p2s_end_time"
          textTransformer={(state) => formatTime(new Date(state))}
        />
      </Flex>
    </ResponsiveToggler>
  )
}
