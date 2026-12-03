import clsx from "clsx";
import {Button, Card, Flex, Icon, Typography} from "@/shared/ui-kit";
import {mdiMusic, mdiPause, mdiPlay, mdiSkipNext, mdiSkipPrevious, mdiSpeaker} from "@mdi/js";
import styles from "./media-card-layout.module.scss";

type Props = {
  title: string,
  subtitle: string,
  source?: string,
  image?: string,
  progress?: number,
  isPlaying: boolean,
  disabled?: boolean,
  onPrevious: () => void,
  onPlayPause: () => void,
  onNext: () => void,
}

export default function MediaCardLayout(props: Props) {
  const isBackdropShown = props.isPlaying && props.image != null;

  return (
    <Card
      stackCount={2}
      padding="sm"
      color={props.isPlaying && !isBackdropShown ? "purple" : undefined}
      className={clsx(styles["card"], isBackdropShown ? styles["blurred"] : props.isPlaying && styles["colored"])}
    >
      {isBackdropShown && (
        <div className={styles["backdrop"]} style={{backgroundImage: `url("${props.image}")`}}/>
      )}
      <Flex gap="sm" className={styles["body"]}>
        <div className={styles["cover"]} style={props.image ? {backgroundImage: `url("${props.image}")`} : undefined}>
          {!props.image && (
            <Icon path={mdiMusic} size="lg" color="secondary"/>
          )}
        </div>
        <Flex vertical grow justify="space-between" className={styles["content"]}>
          <Flex vertical className={styles["text"]}>
            <Typography.Text bold className={styles["ellipsis"]}>
              {props.title}
            </Typography.Text>
            <Typography.Text fontSize="sm" textColor="secondary" className={styles["ellipsis"]}>
              {props.subtitle}
            </Typography.Text>
            {props.source && (
              <Flex gap="xxs" align="center" className={styles["source"]}>
                <Icon path={mdiSpeaker} size="sm" className={styles["source-icon"]}/>
                <Typography.Text fontSize="xs" className={styles["ellipsis"]}>
                  {props.source}
                </Typography.Text>
              </Flex>
            )}
          </Flex>
          {props.progress != null && (
            <div className={styles["progress"]}>
              <div className={styles["played"]} style={{width: `${Math.min(1, props.progress) * 100}%`}}/>
            </div>
          )}
          <Flex gap="xs" align="center" className={styles["controls"]}>
            <Button
              outline
              shape="round"
              icon={mdiSkipPrevious}
              className={styles["control"]}
              disabled={props.disabled}
              onClick={props.onPrevious}
            />
            <Button
              shape="round"
              icon={props.isPlaying ? mdiPause : mdiPlay}
              className={styles["play"]}
              disabled={props.disabled}
              onClick={props.onPlayPause}
            />
            <Button
              outline
              shape="round"
              icon={mdiSkipNext}
              className={styles["control"]}
              disabled={props.disabled}
              onClick={props.onNext}
            />
          </Flex>
        </Flex>
      </Flex>
    </Card>
  )
}
