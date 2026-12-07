import {Card, Flex, ProgressBar, Typography} from "@/shared/ui-kit";

export default function ProgressBarPart() {
  return (
    <Flex vertical gap="sm">
      <Typography.Paragraph>Progress Bar</Typography.Paragraph>

      <Card>
        <Flex vertical gap="sm">
          <ProgressBar value={0}/>
          <ProgressBar value={0.38}/>
          <ProgressBar value={0.6} color="green"/>
          <ProgressBar value={0.8} color="yellow"/>
          <ProgressBar value={1} color="red"/>
        </Flex>
      </Card>
    </Flex>
  )
}
