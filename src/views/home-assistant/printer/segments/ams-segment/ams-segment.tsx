import {BootstrapGrid, Flex, Grid, SegmentHeader} from "@/shared/ui-kit";
import {
  mdiHeatWave,
  mdiPrinter3dNozzle,
  mdiPrinter3dNozzleOutline,
  mdiSwapHorizontal,
  mdiThermometer,
  mdiWaterPercent
} from "@mdi/js";
import {AmsCard, toAmsTray} from "@/widgets/home-assistant-cards/ams-card";
import {EntityStateCard} from "@/widgets/home-assistant-cards/entity-state-card";
import {StateCard} from "@/widgets/home-assistant-cards/state-card";
import {useEntity} from "@/shared/hooks/use-entity";
import {useEntityOff} from "@/shared/hooks/use-entity-off";
import {formatDuration} from "@/shared/helpers/format-duration";
import {roundTextTransformer} from "@/shared/text-transformers/number-text-transformer";
import {humanizeState, humidityColor} from "../../helpers/print-status";

export default function AmsSegment() {
  const trays = [
    useEntity("sensor.navatusein_p2s_ams_2_pro_tray_1"),
    useEntity("sensor.navatusein_p2s_ams_2_pro_tray_2"),
    useEntity("sensor.navatusein_p2s_ams_2_pro_tray_3"),
    useEntity("sensor.navatusein_p2s_ams_2_pro_tray_4"),
  ].map(toAmsTray);
  const humidity = useEntity("sensor.navatusein_p2s_ams_2_pro_humidity");
  const status = useEntity("sensor.navatusein_p2s_ams_2_pro_status");
  const dryingTime = useEntity("sensor.navatusein_p2s_ams_2_pro_remaining_drying_time");
  const activeTray = useEntity("sensor.navatusein_p2s_active_tray");
  const externalSpool = useEntity("sensor.navatusein_p2s_external_spool_external_spool");
  const isDryingOff = useEntityOff("binary_sensor.navatusein_p2s_ams_2_pro_drying");

  return (
    <Flex gap="xs" vertical>
      <SegmentHeader icon={mdiPrinter3dNozzle} title="AMS 2 Pro"/>
      <BootstrapGrid.Row verticalGutter="xs" horizontalGutter="xs">
        <BootstrapGrid.Column span={12} md={24}>
          <AmsCard trays={trays} stackCount={4}/>
        </BootstrapGrid.Column>
        <BootstrapGrid.Column span={12} md={24}>
          <Grid columns={2} gap="xs">
            <StateCard
              title="Humidity"
              text={`${roundTextTransformer(humidity.state)}%`}
              icon={mdiWaterPercent}
              color={humidityColor(humidity.state)}
            />
            <EntityStateCard
              title="Temperature"
              entity="sensor.navatusein_p2s_ams_2_pro_temperature"
              icon={mdiThermometer}
            />
            <StateCard
              title="Drying"
              text={isDryingOff ? "Off" : formatDuration(Number(dryingTime.state) * 60)}
              icon={mdiHeatWave}
              color={isDryingOff ? undefined : "orange"}
            />
            <StateCard
              title="Status"
              text={humanizeState(status.state)}
              icon={mdiSwapHorizontal}
            />
            <Grid.Element colSpan={2}>
              <StateCard
                title="Active filament"
                text={activeTray.state}
                icon={mdiPrinter3dNozzle}
                color="teal"
              />
            </Grid.Element>
            <Grid.Element colSpan={2}>
              <StateCard
                title="External spool"
                text={externalSpool.state}
                icon={mdiPrinter3dNozzleOutline}
              />
            </Grid.Element>
          </Grid>
        </BootstrapGrid.Column>
      </BootstrapGrid.Row>
    </Flex>
  )
}
