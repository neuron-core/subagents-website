/** The open-source framework the product extends. */
export const BRAND = 'Neuron AI';
/** The brand of the product name, in the site title, the logo and the copy. */
export const PRODUCT = 'Subagents';
export const PRODUCT_NAME = `${BRAND} ${PRODUCT}`;

export const PACKAGE = 'neuron-core/subagents';
export const PHP_MIN_VERSION = '8.1';

export const FRAMEWORKS = {
  laravel: { name: 'Laravel', package: 'neuron-core/subagents-laravel' },
  symfony: { name: 'Symfony', package: 'neuron-core/subagents-symfony' },
} as const;

export const FRAMEWORK_NAMES = Object.values(FRAMEWORKS).map((framework) => framework.name);

/** The statuses a task has in the ledger. */
export const TASK_STATUSES = ['pending', 'completed', 'failed'] as const;

/** The statuses a front end can show for a task. */
export const TASK_CHIP_STATUSES = ['queued', 'running', 'stopping', 'done', 'failed'] as const;
export type TaskChipStatus = (typeof TASK_CHIP_STATUSES)[number];

/** The tools the toolkit adds next to the background tools. */
export const MANAGEMENT_TOOLS = { check: 'check_tool', stop: 'stop_tool' } as const;

export const SUBAGENT_MAX_ATTEMPTS = 3;

export const BACKGROUND_KINDS = [
  {
    name: 'Sub-agent',
    sees: 'a tool with a `prompt` argument',
    runs: 'always',
    use: 'research, code review, analysis: anything that needs its own reasoning',
  },
  {
    name: 'Background tool',
    sees: "`<tool>_background`, with the tool's own arguments",
    runs: 'always',
    use: 'deployments, exports, long reports: tools that are always slow',
  },
  {
    name: 'On-demand tool',
    sees: 'the tool itself, plus `run_in_background`',
    runs: 'when the model asks for it',
    use: '`bash`, builds, test suites: tools that are fast or slow depending on the call',
  },
];
