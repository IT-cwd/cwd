import { stats } from "../content/company.json";
import { Globe2, Layers, FolderCheck, Users } from "lucide-react";
const icons = { Globe2, Layers, FolderCheck, Users };
export function Stats() {
  return (
    <div id="overview">
      <div className="wrap stats" data-reveal-stagger>
        {stats.map(({ icon, value, label }) => {
          const Icon = icons[icon];
          return (
            <div key={label}>
              <Icon />
              <div>
                <b>{value}</b>
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
