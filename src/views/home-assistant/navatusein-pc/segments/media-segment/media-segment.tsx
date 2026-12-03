import {Flex, SegmentHeader} from "@/shared/ui-kit";
import {mdiPlayPause} from "@mdi/js";
import {MediaControlsCard, MediaPlayerCard} from "@/widgets/home-assistant-cards/media-player-card";
import {useEntity} from "@/shared/hooks/use-entity";

export default function MediaSegment() {
  const musicPlayer = useEntity("media_player.navatusein_pc");

  return (
    <Flex gap="xs" vertical>
      <SegmentHeader icon={mdiPlayPause} title="Media" iconColor="green"/>
      {musicPlayer.state == "playing" ? (
        <MediaPlayerCard entity="media_player.navatusein_pc"/>
      ) : (
        <MediaControlsCard
          titleEntity="sensor.navatusein_pc_now_playing"
          imageEntity="image.navatusein_pc_media_cover"
          sourceEntity="sensor.navatusein_pc_media_app"
          playingEntity="binary_sensor.navatusein_pc_media_playing"
          previousEntity="button.navatusein_pc_media_previous_track"
          playPauseEntity="button.navatusein_pc_media_play_pause"
          nextEntity="button.navatusein_pc_media_next_track"
        />
      )}
    </Flex>
  )
}
