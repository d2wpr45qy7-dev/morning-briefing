import {z} from 'zod';
export const schema = z.object({
  // palette (defaults: cream canvas, Old Glory red + blue)
  cream: z.string().default('#F9F6EE'),
  parchment: z.string().default('#F2EDE1'),
  card: z.string().default('#FFFFFF'),
  ink: z.string().default('#0F172A'),
  red: z.string().default('#B22234'),
  blue: z.string().default('#3C3B6E'),
  // copy
  opener: z.string().default("It's like a heist."),
  tweet1: z.object({name: z.string(), handle: z.string(), body: z.string()}).default({
    name: 'Placeholder Name', handle: '@placeholder', body: "It's pretty disappointing to see this narrative repeated without a single source behind it."}),
  tweet2: z.object({name: z.string(), handle: z.string(), body: z.string()}).default({
    name: 'Another Account', handle: '@anotheraccount', body: 'Funding trail points back to a well-known contractor. Details in the thread below.'}),
  headline1: z.string().default('Secret lectures abroad spark fresh debate'),
  headline2: z.string().default('Strategic partnership announced for battle tech'),
  logo1: z.string().default('NORTHWIND'),
  logo2: z.string().default('AGENCY'),
  seal: z.string().default('DEPARTMENT OF INTELLIGENCE'),
  brand: z.string().default('youngmajority'),
  tagline: z.string().default('Announcement soon.'),
  // optional media (drop files in /public and pass the filename)
  audioSrc: z.string().optional(),
});
export type Props = z.infer<typeof schema>;
