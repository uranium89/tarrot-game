export interface LayerDescriptor {
  readonly id: 'domain' | 'game' | 'services' | 'ui';
  readonly label: string;
}

export const DOMAIN_LAYER: LayerDescriptor = {
  id: 'domain',
  label: 'Pure Tarot Domain & Rules',
};
