// Lab page: every Button variant at every size, then icons, states, disabled, invalid and toggles.

import { useState } from "react";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  DuplicateIcon,
  EyeIcon,
  EyeOffIcon,
  FolderOpenIcon,
  RefreshIcon,
  SparkleIcon,
  TrashIcon,
} from "../../icons";
import { Icon } from "../icon/Icon";
import { Button } from "./Button";

const VARIANTS = ["primary", "secondary", "outline", "ghost", "danger"] as const;
const SIZES = ["sm", "md", "lg"] as const;

export default function ButtonLab() {
  const [pressed, setPressed] = useState(true);
  const [second, setSecond] = useState(false);
  const [loop, setLoop] = useState(true);

  return (
    <div className="lab-stack">
      {SIZES.map((size) => (
        <div key={size} className="lab-row">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
        </div>
      ))}

      <p className="lab-hint">A color of its own</p>
      <div className="lab-row">
        <Button fill="var(--iro-warning)" ink="var(--iro-bg)">
          Update
        </Button>
        <Button fill="var(--iro-warning)" ink="var(--iro-bg)" disabled>
          Update
        </Button>
      </div>

      <p className="lab-hint">With icons</p>
      <div className="lab-row">
        <Button variant="primary" icon={<Icon icon={SparkleIcon} />}>
          Primary
        </Button>
        <Button icon={<Icon icon={DuplicateIcon} />}>Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost" icon={<Icon icon={FolderOpenIcon} />}>
          Ghost
        </Button>
        <Button variant="danger" icon={<Icon icon={TrashIcon} />}>
          Danger
        </Button>
      </div>
      <div className="lab-row">
        <Button size="sm" icon={<Icon icon={DuplicateIcon} />}>
          Small
        </Button>
        <Button size="lg" variant="primary" icon={<Icon icon={SparkleIcon} />}>
          Large
        </Button>
        <Button variant="primary" iconEnd={<Icon icon={ArrowRightIcon} />}>
          Continue
        </Button>
        <Button iconEnd={<Icon icon={ChevronDownIcon} />}>Options</Button>
      </div>

      <p className="lab-hint">Loading and disabled: filled ones turn a solid quiet fill, bare ones only dim</p>
      <div className="lab-row">
        <Button loading>Loading</Button>
        <Button variant="primary" loading>
          Saving
        </Button>
        {VARIANTS.map((variant) => (
          <Button key={variant} variant={variant} disabled>
            {variant}
          </Button>
        ))}
        <Button variant="ghost" icon={<Icon icon={FolderOpenIcon} />} disabled>
          Ghost
        </Button>
        <Button pressed disabled>
          pressed
        </Button>
      </div>

      <p className="lab-hint">Invalid: what it shows is wrong (a picked file that's gone); stays red while disabled</p>
      <div className="lab-row">
        <Button invalid icon={<Icon icon={AlertTriangleIcon} />}>
          model.safetensors
        </Button>
        <Button invalid disabled icon={<Icon icon={AlertTriangleIcon} />}>
          model.safetensors
        </Button>
      </div>

      <p className="lab-hint">Toggles</p>
      <div className="lab-row">
        <Button
          pressed={pressed}
          icon={<Icon icon={pressed ? EyeIcon : EyeOffIcon} />}
          onClick={() => setPressed(!pressed)}
        >
          {pressed ? "On" : "Off"}
        </Button>
        <Button
          pressed={second}
          icon={<Icon icon={second ? EyeIcon : EyeOffIcon} />}
          onClick={() => setSecond(!second)}
        >
          {second ? "On" : "Off"}
        </Button>
        <Button pressed={loop} tone="action" icon={<Icon icon={RefreshIcon} />} onClick={() => setLoop(!loop)}>
          Loop (main action only)
        </Button>
      </div>

      <p className="lab-hint">The main action (Generate)</p>
      <div className="lab-row">
        <Button variant="action" style={{ width: 220, maxWidth: "100%", height: 72, fontSize: "var(--iro-text-lg)" }}>
          Generate
        </Button>
        <Button variant="action">Render</Button>
        <Button variant="action" disabled>
          Render
        </Button>
      </div>
    </div>
  );
}
