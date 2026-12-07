import {HassEntity} from "home-assistant-js-websocket";
import {AmsTray} from "../types/types";

// Bambu reports translucent filament with the same colour as an empty tray
const TRANSLUCENT_COLOR = "#dfe8ec";

export function toAmsTray(entity: HassEntity): AmsTray {
  const attributes = entity.attributes;
  const empty = attributes.empty == true;
  const color = String(attributes.color ?? "");

  return {
    color: !empty && color.toLowerCase() == "#00000000" ? TRANSLUCENT_COLOR : color,
    type: attributes.type ?? "",
    remain: Number(attributes.remain ?? -1),
    empty: empty,
    active: attributes.active == true,
  };
}
