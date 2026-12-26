import {
  LandPlot,
  Building2,
  Route,
  Trees,
  Construction,
  Clock,
  FileCheck2,
  Droplet,
  Network,
  Layers,
  Bell,
  Scan,
  Sun,
  CloudRain,
  Gauge,
  Waves,
  PencilRuler,
  Factory,
  Settings2,
  Users,
} from "lucide-react";

const symbols = {
  LandPlot,
  Building2,
  Route,
  Trees,
  Construction,
  Clock,
  FileCheck2,
  Droplet,
  Network,
  Layers,
  Bell,
  Scan,
  Sun,
  CloudRain,
  Gauge,
  Waves,
  PencilRuler,
  Factory,
  Settings2,
  Users,
};

export function ProjectFigures({ figures }) {
  return (
    <dl className="project-figures">
      {figures.map(({ value, unit, label, icon }) => {
        const Icon = symbols[icon] || Gauge;
        return (
          <div key={label}>
            <dt>
              <Icon strokeWidth={1.6} aria-hidden="true" />
              {label}
            </dt>
            <dd>
              {value}
              {unit && <span> {unit}</span>}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
