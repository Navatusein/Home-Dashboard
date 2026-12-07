import {ComponentProps} from "react";
import {cva, VariantProps} from "class-variance-authority";
import styles from "./progress-bar.module.scss";
import {COLORS, ColorToken} from "@/shared/constants/colors";

const colorVariants = Object.fromEntries(
  COLORS.map(value => [value, styles[`color-${value}`]])
) as Record<ColorToken, string>;

const variants = cva(
  styles["base"],
  {
    variants: {
      color: {
        default: null,
        ...colorVariants
      }
    },
    defaultVariants: {},
  }
)

type Props = Omit<ComponentProps<"div">, "color"> & VariantProps<typeof variants> & {
  value: number;
}

export default function ProgressBar(props: Props) {
  const {className, color, value, ...otherProps} = props;

  return (
    <div
      data-slot="progress-bar"
      className={variants({
        className: className,
        color: color
      })}
      {...otherProps}
    >
      <div className={styles["value"]} style={{width: `${Math.min(1, Math.max(0, value)) * 100}%`}}/>
    </div>
  )
}
