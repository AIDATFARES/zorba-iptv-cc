import { facts } from '@/config/site';

const plus = (n) => `${n.toLocaleString('en-US')}+`;

/** Headline service stats — only confirmed facts from config/site.js; a stat is hidden while its value is null. */
export function serviceStats() {
  return [
    facts.maxQuality && { value: '4K & FHD', label: 'Ultra High Definition Streams' },
    facts.channelCount && { value: plus(facts.channelCount), label: 'Live TV Channels' },
    facts.vodCount && { value: plus(facts.vodCount), label: 'VOD Movies & Series' },
    facts.serverUptime && { value: facts.serverUptime, label: 'Infrastructure Server Uptime' },
  ].filter(Boolean);
}
