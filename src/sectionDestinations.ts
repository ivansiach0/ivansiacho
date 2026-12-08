export const sectionDestinations = [
  { id: 'home', label: 'Home' },
  { id: 'selected-experience', label: 'Selected experience' },
  { id: 'crowdcomfort-via-vanhack-title', label: 'CrowdComfort via VanHack' },
  { id: 'crowdcomfort-title', label: 'CrowdComfort' },
  { id: 'huge-google-pay-title', label: 'Huge / Google Pay' },
] as const;

export type SectionDestination = typeof sectionDestinations[number]['id'];

export function destinationFromHash(hash: string): SectionDestination {
  return sectionDestinations.find(destination => `#${destination.id}` === hash)?.id ?? 'home';
}
