import {ReactNode} from "react";
import {Card} from "@/shared/ui-kit";
import styles from "./image-card.module.scss";

type Props = {
  image: string,
  aspectRatio: number,
  minStackCount: number,
  children?: ReactNode,
}

export default function ImageCard(props: Props) {
  return (
    <Card padding="sm" className={styles["card"]} style={{["--image-card-min-stack-count" as never]: props.minStackCount}}>
      <div className={styles["image"]} style={{backgroundImage: `url("${props.image}")`, aspectRatio: props.aspectRatio}}>
        {props.children}
      </div>
    </Card>
  )
}
