import { BRAND, PRODUCT_NAME } from './product';

export const SITE = {
  /** The name in the page title and the logo. */
  title: PRODUCT_NAME,
  description: `Give any ${BRAND} agent background tools and sub-agents. It hands slow work to other processes, runs it side by side, and keeps talking with your user.`,
};

export const LINKS = {
  contact: 'https://form.typeform.com/to/Ba6XOU1t',
  neuronGithub: 'https://github.com/neuron-core/neuron-ai',
  neuronDocs: 'https://docs.neuron-ai.dev',
  neuronIq: 'https://neuron-iq.dev',
};

type NavItem = { label: string; href: string; external?: boolean };

export const NAV: NavItem[] = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Production', href: '#production' },
  { label: 'Custom development', href: '#custom-development' },
  { label: 'Neuron IQ', href: LINKS.neuronIq, external: true },
];
