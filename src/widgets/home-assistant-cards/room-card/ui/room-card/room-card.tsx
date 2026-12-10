import {Card, Flex, Icon, RoundedIcon, Typography} from "@/shared/ui-kit";
import {mdiLightbulb, mdiLightbulbOutline} from "@mdi/js";
import {usePathname, useRouter} from "next/navigation";
import LightKey from "../light-key/light-key";
import styles from "./room-card.module.scss";
import {EntityNameLight, EntityNameSensor} from "@/shared/types/ha-domains";
import {isOffState} from "@hakit/core";
import {useEntity} from "@/shared/hooks/use-entity";
import {roundTextTransformer} from "@/shared/text-transformers/number-text-transformer";
import useGestures, {stopGestures} from "@/shared/hooks/use-gestures";

type Props = {
  roomName: string;
  roomIcon: string;
  roomModalPath: string;
  lightEntity: EntityNameLight;
  leftLightEntity?: EntityNameLight;
  rightLightEntity?: EntityNameLight;
  temperatureEntity?: EntityNameSensor;
}

export default function RoomCard(props: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const lightEntity = useEntity(props.lightEntity);
  const temperatureEntity = useEntity(props.temperatureEntity ?? "unknown");

  const isLightOn = !isOffState(lightEntity.state);

  const gestureBind = useGestures<HTMLDivElement>({
    onClickAction: () => router.push(`${pathname}?modal=${props.roomModalPath}`),
    moveThreshold: 20
  });

  return (
    <Card
      clickable
      padding="sm"
      color={isLightOn ? "yellow" : "default"}
      {...gestureBind}
    >
      <Flex gap="xs">
        <Flex vertical justify="space-between" className={styles["container"]}>
          <RoundedIcon
            path={isLightOn ? mdiLightbulb : mdiLightbulbOutline}
            clickable
            onClick={() => lightEntity.service.toggle()}
            {...stopGestures}
          />
          <Flex vertical gap="xxs">
            <Flex align="center" gap="xs">
              <Icon path={props.roomIcon}/>
              <Typography.Text>
                {(
                  props.temperatureEntity ?
                  `${roundTextTransformer(temperatureEntity.state)}${temperatureEntity.attributes.unit_of_measurement}`:
                  "--"
                )}
              </Typography.Text>
            </Flex>
            <Typography.Text textColor="secondary" fontSize="sm">
              {props.roomName}
            </Typography.Text>
          </Flex>
        </Flex>
        <Flex vertical gap="xxs" className={styles["action-container"]}>
          {props.leftLightEntity && props.rightLightEntity ? (
            <>
              <LightKey entity={props.leftLightEntity} label="L"/>
              <LightKey entity={props.rightLightEntity} label="R"/>
            </>
          ) : (
            <LightKey entity={props.lightEntity}/>
          )}
        </Flex>
      </Flex>
    </Card>
  )
}
