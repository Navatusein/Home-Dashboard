import {isUnavailableState, useHass} from "@hakit/core";
import {useEntity} from "@/shared/hooks/use-entity";
import {EntityNameBinarySensor, EntityNameButton, EntityNameImage, EntityNameSensor} from "@/shared/types/ha-domains";
import {useEntityOff} from "@/shared/hooks/use-entity-off";
import MediaCardLayout from "../media-card-layout/media-card-layout";

type Props = {
  titleEntity: EntityNameSensor,
  imageEntity?: EntityNameImage,
  sourceEntity?: EntityNameSensor,
  playingEntity: EntityNameBinarySensor,
  previousEntity: EntityNameButton,
  playPauseEntity: EntityNameButton,
  nextEntity: EntityNameButton,
}

export default function MediaControlsCard(props: Props) {
  const title = useEntity(props.titleEntity);
  const image = useEntity(props.imageEntity ?? "unknown", {returnNullIfNotFound: true});
  const source = useEntity(props.sourceEntity ?? "unknown", {returnNullIfNotFound: true});
  const hassUrl = useHass((state) => state.hassUrl);
  const previous = useEntity(props.previousEntity);
  const playPause = useEntity(props.playPauseEntity);
  const next = useEntity(props.nextEntity);

  const isPlaying = !useEntityOff(props.playingEntity);
  const isUnavailable = isUnavailableState(title.state);
  const separator = title.state.indexOf(" - ");
  const picture = image?.attributes.entity_picture && !isUnavailableState(image.state) ? `${image.attributes.entity_picture}&state=${encodeURIComponent(image.state)}` : undefined;

  return (
    <MediaCardLayout
      title={isUnavailable ? "--" : (separator > 0 ? title.state.slice(separator + 3) : title.state)}
      subtitle={!isUnavailable && separator > 0 ? title.state.slice(0, separator) : "Now Playing"}
      source={!isUnavailable && source != null && !isUnavailableState(source.state) ? source.state : undefined}
      image={!isUnavailable && picture && hassUrl ? new URL(picture, hassUrl).href : undefined}
      isPlaying={isPlaying && !isUnavailable}
      disabled={isUnavailable}
      onPrevious={() => previous.service.press()}
      onPlayPause={() => playPause.service.press()}
      onNext={() => next.service.press()}
    />
  )
}
