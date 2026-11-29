import { Sigma, Table, Users, Layers, ShieldAlert, Network, Shapes, Package, FileCode } from "lucide-react";

const icons = {
  sigma: Sigma,
  table: Table,
  users: Users,
  layers: Layers,
  shield: ShieldAlert,
  network: Network,
  shapes: Shapes,
  package: Package,
};

export default function ProgramIcon({ name, size = 24 }) {
  const Icon = icons[name] || FileCode;
  return <Icon size={size} />;
}
