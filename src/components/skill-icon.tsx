import {
  Activity,
  Code2,
  Database,
  Gauge,
  GitBranch,
  HardDrive,
  Headset,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  SiDocker,
  SiGithubactions,
  SiLinux,
  SiNginx,
  SiPostgresql,
} from "react-icons/si";

export function SkillIcon({ name }: { name: string }) {
  const cls = "h-4 w-4 text-accent shrink-0";
  switch (name) {
    case "linux":
      return <SiLinux className={cls} aria-hidden="true" />;
    case "docker":
      return <SiDocker className={cls} aria-hidden="true" />;
    case "nginx":
      return <SiNginx className={cls} aria-hidden="true" />;
    case "actions":
      return <SiGithubactions className={cls} aria-hidden="true" />;
    case "postgresql":
      return <SiPostgresql className={cls} aria-hidden="true" />;
    case "server":
      return <Server className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "lock":
      return <Lock className={cls} aria-hidden="true" />;
    case "database":
      return <Database className={cls} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={cls} aria-hidden="true" />;
    case "git":
      return <GitBranch className={cls} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={cls} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "network":
      return <Network className={cls} aria-hidden="true" />;
    case "backup":
      return <HardDrive className={cls} aria-hidden="true" />;
    case "support":
      return <Headset className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}
