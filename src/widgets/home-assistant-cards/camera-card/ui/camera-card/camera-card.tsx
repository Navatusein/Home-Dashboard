"use client"

import {ReactNode, useRef} from "react";
import {isUnavailableState, useCamera} from "@hakit/core";
import {mdiCameraOff, mdiFullscreen} from "@mdi/js";
import {Card, Flex, Icon, RoundedIcon} from "@/shared/ui-kit";
import {EntityNameCamera} from "@/shared/types/ha-domains";
import {useHls} from "../../hooks/use-hls";
import styles from "./camera-card.module.scss";

type Props = {
  entity: EntityNameCamera,
  children?: ReactNode,
}

export default function CameraCard(props: Props) {
  const camera = useCamera(props.entity, {imageWidth: 1280});
  const videoRef = useRef<HTMLVideoElement>(null);

  useHls(videoRef, camera.stream.url, camera.stream.refresh);

  if (isUnavailableState(camera.state)) {
    return (
      <Card padding={0} className={styles["card"]}>
        <Flex align="center" justify="center" className={styles["placeholder"]}>
          <Icon path={mdiCameraOff} size="xl" color="secondary"/>
        </Flex>
      </Card>
    )
  }

  return (
    <Card padding={0} className={styles["card"]}>
      <video
        ref={videoRef}
        className={styles["video"]}
        poster={camera.poster.url}
        muted
        playsInline
      />
      <Flex justify="space-between" align="end" gap="xs" className={styles["overlay"]}>
        <Flex gap="xs" wrap>
          {props.children}
        </Flex>
        <RoundedIcon clickable path={mdiFullscreen} onClick={() => videoRef.current?.requestFullscreen()}/>
      </Flex>
    </Card>
  )
}
