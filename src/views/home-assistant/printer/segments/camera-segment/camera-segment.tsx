import {Flex, SegmentHeader} from "@/shared/ui-kit";
import {Chips} from "@/shared/ui-kit/chips";
import {mdiCctv, mdiLayersTriple} from "@mdi/js";
import {CameraCard} from "@/widgets/home-assistant-cards/camera-card";
import {useEntity} from "@/shared/hooks/use-entity";
import {ACTIVE_PRINT_STATUSES, printStatusColor, printStatusTextTransformer} from "../../helpers/print-status";

export default function CameraSegment() {
  const status = useEntity("sensor.navatusein_p2s_print_status");
  const layer = useEntity("sensor.navatusein_p2s_current_layer");
  const totalLayers = useEntity("sensor.navatusein_p2s_total_layer_count");

  return (
    <Flex gap="xs" vertical>
      <SegmentHeader icon={mdiCctv} title="Camera"/>
      <CameraCard entity="camera.navatusein_p2s_camera">
        <Chips color={printStatusColor(status.state)} text={printStatusTextTransformer(status.state)}/>
        {ACTIVE_PRINT_STATUSES.includes(status.state) && (
          <Chips icon={mdiLayersTriple} text={`${layer.state} / ${totalLayers.state}`}/>
        )}
      </CameraCard>
    </Flex>
  )
}
