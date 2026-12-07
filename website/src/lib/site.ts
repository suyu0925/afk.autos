export const site = {
  name: '自动非暂离',
  domain: 'afk.autos',
  tagline: '人类偶尔离线，想法自动在线。',
  description: '一些自己做的项目、写下的文章，以及还没想完的几句话。',
};

export const sections = {
  projects: { label: '项目', listTitle: '做过的项目', description: '做出来了，或者还在做。' },
  posts: { label: '文章', listTitle: '写下的文章', description: '把值得多想一会儿的事写下来。' },
  notes: { label: '随记', listTitle: '零散的随记', description: '几句话也值得留个位置。' },
} as const;

export type Section = keyof typeof sections;
