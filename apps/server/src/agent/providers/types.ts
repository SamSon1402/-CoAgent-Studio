import type { AgentConfig } from '@coagent/shared';

export interface CompleteArgs {
  system: string;
  message: string;
  config: AgentConfig;
}

export type Complete = (args: CompleteArgs) => Promise<string>;
