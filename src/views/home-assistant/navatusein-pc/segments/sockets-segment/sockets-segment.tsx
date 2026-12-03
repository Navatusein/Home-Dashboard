import {Flex, Grid, SegmentHeader} from "@/shared/ui-kit";
import {mdiDesktopTower, mdiMicrophone, mdiPowerSocketEu, mdiSpeaker} from "@mdi/js";
import {SwitchCard} from "@/widgets/home-assistant-cards/switch-card";

export default function SocketsSegment() {
  return (
    <Flex gap="xs" vertical>
      <SegmentHeader icon={mdiPowerSocketEu} title="Sockets" iconColor="yellow"/>
      <Grid columns={2} gap="xs">
        <Grid.Element colSpan={2}>
          <SwitchCard
            title="PC"
            icon={mdiDesktopTower}
            entity="switch.pc_nas_wr01b"
            powerEntity="sensor.pc_nas_wr01b_power"
            color="teal"
            confirmOff
          />
        </Grid.Element>
        <SwitchCard
          title="Speakers"
          icon={mdiSpeaker}
          entity="switch.pc_speakers_nas_wr01b"
          powerEntity="sensor.pc_speakers_nas_wr01b_power"
          color="teal"
        />
        <SwitchCard
          title="Microphone"
          icon={mdiMicrophone}
          entity="switch.pc_microphone_nas_wr01b"
          powerEntity="sensor.pc_microphone_nas_wr01b_power"
          color="teal"
        />
      </Grid>
    </Flex>
  )
}
