import { useState } from 'react';
import { Button, Checkbox, Group, Stack, UnstyledButton } from '@mantine/core';
import type { ManualLineInput } from '../../logic/types';
import { createEmptyManualLines } from '../../logic/manual';
import classes from './ManualInput.module.css';

interface ManualInputProps {
  onGenerate: (lines: [ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput]) => void;
  label?: string;
}

export const ManualInput = ({ onGenerate, label = 'MANUAL INPUT' }: ManualInputProps) => {
  const [lines, setLines] = useState(createEmptyManualLines);

  const toggleBinary = (index: number) => {
    const next = [...lines] as typeof lines;
    next[index] = { ...next[index], binary: next[index].binary === 1 ? 0 : 1 };
    setLines(next);
  };

  const toggleMoving = (index: number) => {
    const next = [...lines] as typeof lines;
    next[index] = { ...next[index], isMoving: !next[index].isMoving };
    setLines(next);
  };

  return (
    <div className={classes.wrapper}>
      <div className={classes.label}>{label}</div>
      <Stack gap="xs">
        {[...lines].reverse().map((line, reversedI) => {
          const i = 5 - reversedI;
          return (
            <Group key={i} gap="sm" justify="center" align="center">
              <span className={classes.lineNum}>{i + 1}</span>
              <UnstyledButton
                className={classes.lineToggle}
                onClick={() => toggleBinary(i)}
                title={line.binary === 1 ? 'Yang (solid)' : 'Yin (broken)'}
              >
                {line.binary === 1 ? (
                  <div className={classes.yangLine} />
                ) : (
                  <div className={classes.yinLine}>
                    <div className={classes.yinSeg} />
                    <div className={classes.yinGap} />
                    <div className={classes.yinSeg} />
                  </div>
                )}
              </UnstyledButton>
              <Checkbox
                size="xs"
                label="動"
                checked={line.isMoving}
                onChange={() => toggleMoving(i)}
                classNames={{
                  label: classes.checkLabel,
                  input: classes.checkInput,
                }}
              />
            </Group>
          );
        })}
      </Stack>
      <Button
        className={classes.genButton}
        onClick={() => onGenerate(lines)}
        size="xs"
        mt="sm"
        fullWidth
      >
        GENERATE
      </Button>
    </div>
  );
};
