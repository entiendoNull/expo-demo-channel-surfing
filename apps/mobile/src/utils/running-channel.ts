type LaunchInfo = {
  channel?: string | null;
  isEmbeddedLaunch: boolean;
  isEmergencyLaunch: boolean;
};

export function getRunningChannel(launch: LaunchInfo, buildChannel?: string) {
  if (launch.isEmbeddedLaunch || launch.isEmergencyLaunch) return buildChannel;
  return launch.channel || buildChannel;
}
