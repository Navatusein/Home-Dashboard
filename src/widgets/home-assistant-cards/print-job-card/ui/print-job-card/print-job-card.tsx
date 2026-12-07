import {ReactNode} from "react";
import clsx from "clsx";
import {Card, Flex, Icon, ProgressBar, Typography} from "@/shared/ui-kit";
import {mdiPrinter3d} from "@mdi/js";
import {ColorToken} from "@/shared/constants/colors";
import styles from "./print-job-card.module.scss";

type Props = {
  title: string,
  subtitle: string,
  image?: string,
  progress?: number,
  progressText?: string,
  color?: ColorToken,
  children?: ReactNode,
}

export default function PrintJobCard(props: Props) {
  return (
    <Card stackCount={2} padding="xs" color={props.color} className={clsx(props.color && styles["colored"])}>
      <Flex gap="sm" style={{height: "100%"}}>
        <div className={styles["cover"]} style={props.image ? {backgroundImage: `url("${props.image}")`} : undefined}>
          {!props.image && (
            <Icon path={mdiPrinter3d} size="lg" color="secondary"/>
          )}
        </div>
        <Flex vertical grow justify="space-between" className={styles["content"]}>
          <Flex vertical>
            <Typography.Text bold className={styles["ellipsis"]}>
              {props.title}
            </Typography.Text>
            <Typography.Text fontSize="sm" textColor="secondary" className={styles["ellipsis"]}>
              {props.subtitle}
            </Typography.Text>
          </Flex>
          {props.children && (
            <Flex gap="xs" wrap>
              {props.children}
            </Flex>
          )}
          {props.progress != null && (
            <Flex align="center" gap="xs">
              <ProgressBar value={props.progress} className={styles["progress"]}/>
              <Typography.Text fontSize="xs" textColor="secondary">
                {props.progressText}
              </Typography.Text>
            </Flex>
          )}
        </Flex>
      </Flex>
    </Card>
  )
}
