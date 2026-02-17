import { Group, Select, SegmentedControl, Switch } from '@mantine/core';
import type { CastMode, NoteName, ScaleName } from '../../logic/types';
import { NOTE_NAMES, SCALE_NAMES } from '../../logic/scales';
import classes from './InputPanel.module.css';

interface InputPanelProps {
  tonic: NoteName;
  scale: ScaleName;
  mode: CastMode;
  manualMode: boolean;
  onTonicChange: (value: NoteName) => void;
  onScaleChange: (value: ScaleName) => void;
  onModeChange: (value: CastMode) => void;
  onManualToggle: (value: boolean) => void;
}

export const InputPanel = ({
  tonic, scale, mode, manualMode,
  onTonicChange, onScaleChange, onModeChange, onManualToggle,
}: InputPanelProps) => (
  <div className={classes.panel}>
    <div className={classes.label}>CONTROL PANEL</div>
    <Group gap="md" justify="center" wrap="wrap">
      <Select
        label="TONIC"
        value={tonic}
        onChange={(v) => v && onTonicChange(v as NoteName)}
        data={NOTE_NAMES}
        classNames={{
          input: classes.selectInput,
          label: classes.selectLabel,
          dropdown: classes.dropdown,
        }}
        w={120}
        allowDeselect={false}
      />
      <Select
        label="SCALE"
        value={scale}
        onChange={(v) => v && onScaleChange(v as ScaleName)}
        data={SCALE_NAMES}
        classNames={{
          input: classes.selectInput,
          label: classes.selectLabel,
          dropdown: classes.dropdown,
        }}
        w={200}
        allowDeselect={false}
      />
    </Group>
    <Group gap="lg" justify="center" mt="md" wrap="wrap">
      <div>
        <div className={classes.controlLabel}>MODE</div>
        <SegmentedControl
          value={mode}
          onChange={(v) => onModeChange(v as CastMode)}
          data={[
            { label: 'COMBINED', value: 'combined' },
            { label: 'SEPARATE', value: 'separate' },
          ]}
          classNames={{
            root: classes.segRoot,
            label: classes.segLabel,
            indicator: classes.segIndicator,
          }}
          size="xs"
        />
      </div>
      <div>
        <div className={classes.controlLabel}>INPUT</div>
        <Switch
          label={manualMode ? 'MANUAL' : 'RANDOM'}
          checked={manualMode}
          onChange={(e) => onManualToggle(e.currentTarget.checked)}
          classNames={{
            label: classes.switchLabel,
            track: classes.switchTrack,
          }}
          size="md"
        />
      </div>
    </Group>
  </div>
);
