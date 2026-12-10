import {Flex, Icon, Typography} from "@/shared/ui-kit";
import {mdiPower} from "@mdi/js";
import {isOffState} from "@hakit/core";
import clsx from "clsx";
import styles from "./light-key.module.scss";
import {EntityNameLight} from "@/shared/types/ha-domains";
import {useEntity} from "@/shared/hooks/use-entity";
import {stopGestures} from "@/shared/hooks/use-gestures";

type Props = {
  entity: EntityNameLight;
  label?: string;
}

export default function LightKey(props: Props) {
  const entity = useEntity(props.entity);

  const isOn = !isOffState(entity.state);

  return (
    <Flex
      vertical
      data-clickable
      justify={props.label ? "center" : isOn ? "start" : "end"}
      align={props.label ? "center" : undefined}
      className={clsx(styles["base"], isOn && styles["on"])}
      onClick={() => entity.service.toggle()}
      {...stopGestures}
    >
      {props.label ? (
        <Typography.Text fontSize="sm">
          {props.label}
        </Typography.Text>
      ) : (
        <Flex align="center" justify="center" className={styles["knob"]}>
          <Icon path={mdiPower} size="sm"/>
        </Flex>
      )}
    </Flex>
  )
}
