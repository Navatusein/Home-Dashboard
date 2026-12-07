import {CSSProperties} from "react";
import {Flex, SegmentHeader} from "@/shared/ui-kit";
import {Chips} from "@/shared/ui-kit/chips";
import {
  mdiDoorClosed,
  mdiDoorOpen,
  mdiFan,
  mdiHeatingCoil,
  mdiLightbulbOn,
  mdiLightbulbOutline,
  mdiPrinter3d,
  mdiPrinter3dNozzleHeat,
  mdiThermometer
} from "@mdi/js";
import {ImageCard} from "@/widgets/home-assistant-cards/image-card";
import {useEntity} from "@/shared/hooks/use-entity";
import {useEntityOff} from "@/shared/hooks/use-entity-off";
import {roundTextTransformer} from "@/shared/text-transformers/number-text-transformer";

// Size of public/printers/p2s.webp
const IMAGE_ASPECT_RATIO = 716 / 924;

const temperature = (current: string, target: string = "0") => (
  Number(target) > 0 ? `${roundTextTransformer(current)}° / ${roundTextTransformer(target)}°` : `${roundTextTransformer(current)}°`
);

// Places a chip centred on a point of the printer image, in percent
const at = (left: number, top: number): CSSProperties => ({
  position: "absolute",
  left: `${left}%`,
  top: `${top}%`,
  translate: "-50% -50%",
  whiteSpace: "nowrap",
});

export default function PrinterSegment() {
  const nozzle = useEntity("sensor.navatusein_p2s_nozzle_temperature");
  const nozzleTarget = useEntity("sensor.navatusein_p2s_nozzle_target_temperature");
  const bed = useEntity("sensor.navatusein_p2s_bed_temperature");
  const bedTarget = useEntity("sensor.navatusein_p2s_bed_target_temperature");
  const chamber = useEntity("sensor.navatusein_p2s_chamber_temperature");
  const partFan = useEntity("sensor.navatusein_p2s_cooling_fan_speed");
  const auxFan = useEntity("sensor.navatusein_p2s_aux_fan_speed");
  const chamberFan = useEntity("sensor.navatusein_p2s_chamber_fan_speed");
  const isDoorClosed = useEntityOff("binary_sensor.navatusein_p2s_door");
  const isLightOff = useEntityOff("light.navatusein_p2s_chamber_light");

  return (
    <Flex gap="xs" vertical grow>
      <SegmentHeader icon={mdiPrinter3d} title="Printer"/>
      <ImageCard image="/printers/p2s.webp" aspectRatio={IMAGE_ASPECT_RATIO} minStackCount={6}>
        <Chips
          style={at(16, 24)}
          icon={isLightOff ? mdiLightbulbOutline : mdiLightbulbOn}
          color={isLightOff ? undefined : "yellow"}
        />
        <Chips
          style={at(84, 24)}
          icon={mdiFan}
          text={`${chamberFan.state}%`}
        />
        <Chips
          style={at(50, 38)}
          icon={mdiPrinter3dNozzleHeat}
          text={temperature(nozzle.state, nozzleTarget.state)}
        />
        <Chips
          style={at(50, 46)}
          icon={mdiFan}
          text={`${partFan.state}%`}
        />
        <Chips
          style={at(84, 33)}
          icon={mdiThermometer}
          text={temperature(chamber.state)}
        />
        <Chips
          style={at(16, 56)}
          icon={mdiFan}
          text={`${auxFan.state}%`}
        />
        <Chips
          style={at(84, 56)}
          icon={isDoorClosed ? mdiDoorClosed : mdiDoorOpen}
          color={isDoorClosed ? undefined : "orange"}
        />
        <Chips
          style={at(50, 71)}
          icon={mdiHeatingCoil}
          text={temperature(bed.state, bedTarget.state)}
        />
      </ImageCard>
    </Flex>
  )
}
