import {isUnavailableState, useHass} from "@hakit/core";
import {useEntity} from "@/shared/hooks/use-entity";
import {useNow} from "@/shared/hooks/use-now";
import {EntityNameMediaPlayer} from "@/shared/types/ha-domains";
import MediaCardLayout from "../media-card-layout/media-card-layout";

type Props = {
  entity: EntityNameMediaPlayer,
}

export default function MediaPlayerCard(props: Props) {
  const entity = useEntity(props.entity);
  const hassUrl = useHass((state) => state.hassUrl);
  const now = useNow(1000);

  const attributes = entity.attributes;
  const isUnavailable = isUnavailableState(entity.state);
  const isPlaying = entity.state == "playing";
  const picture = attributes.entity_picture;

  const positionAt = attributes.media_position_updated_at ? new Date(attributes.media_position_updated_at).getTime() : 0;
  const position = (attributes.media_position ?? 0) + (isPlaying && positionAt ? Math.max(0, now - positionAt) / 1000 : 0);
  const duration = attributes.media_duration ?? 0;

  return (
    <MediaCardLayout
      title={isUnavailable ? "--" : (attributes.media_title ?? "Nothing playing")}
      subtitle={attributes.media_artist ?? ""}
      source={attributes.friendly_name}
      image={picture && hassUrl ? new URL(picture, hassUrl).href : undefined}
      progress={duration > 0 ? position / duration : undefined}
      isPlaying={isPlaying}
      disabled={isUnavailable}
      onPrevious={() => entity.service.mediaPreviousTrack()}
      onPlayPause={() => entity.service.mediaPlayPause()}
      onNext={() => entity.service.mediaNextTrack()}
    />
  )
}
