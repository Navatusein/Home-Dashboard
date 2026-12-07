"use client"

import {BootstrapGrid, Flex, ResponsiveToggler} from "@/shared/ui-kit";
import {InfoCard} from "@/widgets/home-assistant-cards/info-card";
import {useBreakpoint} from "@/shared/hooks/use-breakpoint";
import StatusSegment from "../../segments/status-segment/status-segment";
import CameraSegment from "../../segments/camera-segment/camera-segment";
import JobSegment from "../../segments/job-segment/job-segment";
import PrinterSegment from "../../segments/printer-segment/printer-segment";
import AmsSegment from "../../segments/ams-segment/ams-segment";

export default function PrinterView() {
  const isNarrow = useBreakpoint("md");

  return (
    <Flex vertical gap="sm">
      <BootstrapGrid.Row verticalGutter="sm" horizontalGutter="sm">
        <BootstrapGrid.Column span={16} md={24}>
          <Flex vertical gap="sm">
            <ResponsiveToggler breakpoint="sm" hide>
              <InfoCard/>
            </ResponsiveToggler>
            <StatusSegment/>
          </Flex>
        </BootstrapGrid.Column>
      </BootstrapGrid.Row>
      <BootstrapGrid.Row verticalGutter="sm" horizontalGutter="sm">
        <BootstrapGrid.Column span={16} md={{span: 24, order: 2}}>
          <Flex vertical gap="sm">
            {!isNarrow && (
              <CameraSegment/>
            )}
            <AmsSegment/>
          </Flex>
        </BootstrapGrid.Column>
        <BootstrapGrid.Column span={8} md={{span: 24, order: 1}}>
          <Flex vertical gap="sm" style={{height: "100%"}}>
            {isNarrow && (
              <CameraSegment/>
            )}
            <JobSegment/>
            <PrinterSegment/>
          </Flex>
        </BootstrapGrid.Column>
      </BootstrapGrid.Row>
    </Flex>
  )
}
