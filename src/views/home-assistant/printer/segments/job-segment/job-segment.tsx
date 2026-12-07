import {Flex, Grid, SegmentHeader} from "@/shared/ui-kit";
import {Chips} from "@/shared/ui-kit/chips";
import {
  mdiClockEnd,
  mdiFileDocumentOutline,
  mdiRuler,
  mdiSpeedometer,
  mdiTextureBox,
  mdiTimerSand,
  mdiWeightGram
} from "@mdi/js";
import {isUnavailableState, useHass} from "@hakit/core";
import {PrintJobCard} from "@/widgets/home-assistant-cards/print-job-card";
import {StateCard} from "@/widgets/home-assistant-cards/state-card";
import {EntityStateCard} from "@/widgets/home-assistant-cards/entity-state-card";
import {useEntity} from "@/shared/hooks/use-entity";
import {formatDuration} from "@/shared/helpers/format-duration";
import {formatTime} from "@/shared/helpers/format-time";
import {numberFixedTextTransformerProvider} from "@/shared/text-transformers/number-text-transformer";
import {
  ACTIVE_PRINT_STATUSES,
  humanizeState,
  printStatusTextTransformer,
  speedProfileColor
} from "../../helpers/print-status";

export default function JobSegment() {
  const hassUrl = useHass((state) => state.hassUrl);
  const status = useEntity("sensor.navatusein_p2s_print_status");
  const stage = useEntity("sensor.navatusein_p2s_current_stage");
  const task = useEntity("sensor.navatusein_p2s_task_name");
  const progress = useEntity("sensor.navatusein_p2s_print_progress");
  const cover = useEntity("image.navatusein_p2s_cover_image");
  const layer = useEntity("sensor.navatusein_p2s_current_layer");
  const totalLayers = useEntity("sensor.navatusein_p2s_total_layer_count");
  const remaining = useEntity("sensor.navatusein_p2s_remaining_time");
  const endTime = useEntity("sensor.navatusein_p2s_end_time");
  const speed = useEntity("sensor.navatusein_p2s_speed_profile");
  const plate = useEntity("sensor.navatusein_p2s_print_bed_type");

  const isActive = ACTIVE_PRINT_STATUSES.includes(status.state);
  const hasTask = !isUnavailableState(task.state) && task.state != "";
  const picture = cover.attributes.entity_picture && !isUnavailableState(cover.state) ? `${cover.attributes.entity_picture}&state=${encodeURIComponent(cover.state)}` : undefined;

  return (
    <Flex gap="xs" vertical>
      <SegmentHeader icon={mdiFileDocumentOutline} title="Job"/>
      <PrintJobCard
        title={hasTask ? task.state : "No print"}
        subtitle={status.state == "running" ? humanizeState(stage.state) : printStatusTextTransformer(status.state)}
        image={picture && hassUrl ? new URL(picture, hassUrl).href : undefined}
        progress={isActive ? Number(progress.state) / 100 : undefined}
        progressText={`${layer.state} / ${totalLayers.state}`}
        color={isActive ? "blue" : undefined}
      >
        {isActive && (
          <>
            <Chips icon={mdiTimerSand} text={formatDuration(Number(remaining.state) * 60)}/>
            <Chips icon={mdiClockEnd} text={formatTime(new Date(endTime.state))}/>
          </>
        )}
      </PrintJobCard>
      <Grid columns={2} gap="xs">
        <EntityStateCard
          title="Weight"
          entity="sensor.navatusein_p2s_print_weight"
          icon={mdiWeightGram}
        />
        <EntityStateCard
          title="Length"
          entity="sensor.navatusein_p2s_print_length"
          icon={mdiRuler}
          textTransformer={numberFixedTextTransformerProvider(1)}
        />
        <StateCard
          title="Speed"
          text={humanizeState(speed.state)}
          icon={mdiSpeedometer}
          color={speedProfileColor(speed.state)}
        />
        <StateCard
          title="Plate"
          text={humanizeState(plate.state)}
          icon={mdiTextureBox}
        />
      </Grid>
    </Flex>
  )
}
