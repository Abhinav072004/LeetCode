import firestore from '@react-native-firebase/firestore';
import { z } from 'zod';

export const qk = {
  problems: (filters?: { tag?: string; diff?: string; search?: string }) =>
    ['problems', filters] as const,
  problem: (id: string) => ['problem', id] as const,
  userProgress: (uid: string, pid: string) => ['userProgress', uid, pid] as const,
};

export const ProblemSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  tags: z.array(z.string()).default([]),
  statement_md: z.string().optional(),
  examples: z
    .array(z.object({ input: z.string(), output: z.string(), explanation: z.string().optional() }))
    .default([]),
  constraints: z.array(z.string()).default([]),
  stats: z.object({ attempts: z.number().int().default(0), solved: z.number().int().default(0) }).default({ attempts: 0, solved: 0 }),
  createdAt: z.any().optional(),
  updatedAt: z.any().optional(),
  isDaily: z.boolean().optional(),
});

export type Problem = z.infer<typeof ProblemSchema>;

export async function fetchProblems({ tag, diff, search }: { tag?: string; diff?: string; search?: string }) {
  let q: any = firestore().collection('problems');
  if (diff) q = q.where('difficulty', '==', diff);
  if (tag) q = q.where('tags', 'array-contains', tag);
  const snap = await q.orderBy('title').limit(50).get();
  const items: Problem[] = snap.docs.map((d: any) => ProblemSchema.parse({ id: d.id, ...d.data() }));
  return search ? items.filter((p) => p.title.toLowerCase().includes(search!.toLowerCase())) : items;
}


