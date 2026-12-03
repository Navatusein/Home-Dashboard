"use client"

import {Grid} from "@/shared/ui-kit";
import {ToggleButton} from "@/widgets/terminal-buttons/toggle-button";
import DeviceLaptopIcon from "@public/icons/devices-and-networks/device-laptop.svg";
import DeviceLaptopOffIcon from "@public/icons/devices-and-networks/device-laptop-off.svg";
import DevicesPcIcon from "@public/icons/devices-and-networks/devices-pc.svg";
import DevicesPcOffIcon from "@public/icons/devices-and-networks/devices-pc-off.svg";
import DeviceDesktopIcon from "@public/icons/devices-and-networks/device-desktop.svg";
import DeviceDesktopOffIcon from "@public/icons/devices-and-networks/device-desktop-off.svg";
import DeviceSpeakerIcon from "@public/icons/media/device-speaker.svg";
import DeviceSpeakerOffIcon from "@public/icons/media/device-speaker-off.svg";
import MicrophoneIcon from "@public/icons/media/microphone.svg";
import MicrophoneOffIcon from "@public/icons/media/microphone-off.svg";
import BrandAppleIcon from "@public/icons/brands/brand-apple.svg";

export default function SocketSegment() {
  return (
    <>
      <Grid.Section rowStart={6} colStart={9} direction="horizontal">
        <ToggleButton
          entity="switch.laptop_nas_wr01b"
          iconEnabled={DeviceLaptopIcon}
          iconDisabled={DeviceLaptopOffIcon}
          colorEnabled="blue"
          title="Laptop"
        />
        <ToggleButton
          entity="switch.pc_nas_wr01b"
          iconEnabled={DevicesPcIcon}
          iconDisabled={DevicesPcOffIcon}
          colorEnabled="blue"
          title="PC"
        />
        <ToggleButton
          entity="switch.pc_speakers_nas_wr01b"
          iconEnabled={DeviceSpeakerIcon}
          iconDisabled={DeviceSpeakerOffIcon}
          colorEnabled="blue"
          title="Speakers"
        />
        <ToggleButton
          entity="switch.pc_microphone_nas_wr01b"
          iconEnabled={MicrophoneIcon}
          iconDisabled={MicrophoneOffIcon}
          colorEnabled="blue"
          title="Microphone"
        />
      </Grid.Section>

      <Grid.Section rowStart={7} colStart={9} direction="horizontal">
        <ToggleButton
          entity="switch.macbook_nas_wr01b"
          icon={BrandAppleIcon}
          colorEnabled="blue"
          title="Mac"
        />
        <ToggleButton
          entity="switch.monitor_left_nas_wr01b"
          iconEnabled={DeviceDesktopIcon}
          iconDisabled={DeviceDesktopOffIcon}
          colorEnabled="blue"
          title="Left"
        />
        <ToggleButton
          entity="switch.monitor_sentral_nas_wr01b"
          iconEnabled={DeviceDesktopIcon}
          iconDisabled={DeviceDesktopOffIcon}
          colorEnabled="blue"
          title="Central"
        />
        <ToggleButton
          entity="switch.monitor_right_nas_wr01b"
          iconEnabled={DeviceDesktopIcon}
          iconDisabled={DeviceDesktopOffIcon}
          colorEnabled="blue"
          title="Right"
        />
      </Grid.Section>
    </>
  )
}
