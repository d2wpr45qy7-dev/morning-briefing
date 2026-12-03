import {z} from 'zod';
const person = z.object({id: z.string(), name: z.string(), role: z.string()});
export const schema = z.object({
  cream: z.string().default('#F9F6EE'), parchment: z.string().default('#F2EDE1'), card: z.string().default('#FFFFFF'),
  ink: z.string().default('#0F172A'), red: z.string().default('#B22234'), blue: z.string().default('#3C3B6E'),
  // photos live in public/people/<id>.jpg (run scripts/bake.py after swapping any photo)
  people: z.array(person).default([
    {id: 'tucker', name: 'TUCKER CARLSON', role: 'THE VOICE'},
    {id: 'vance', name: 'J.D. VANCE', role: 'THE FACE'},
    {id: 'buchanan', name: 'PAT BUCHANAN', role: 'THE ELDER'}]),
  copy: z.record(z.string()).default({
    line1: 'A MOVEMENT|NEEDS A|VOICE.', line2: 'A FACE.', line3: 'A FUTURE.',
    line4: 'THE RIGHT|IS ABOUT|TO CHOOSE.', line5: 'AMERICA|FIRST.',
    kicker: 'THE PALEO-CON RETURN', news1: 'The old right is back in the room', news1k: 'Developing',
    tweetName: 'Placeholder Account', tweetHandle: '@placeholder', tweet1: 'The people who built this movement are not done yet.',
    seal: 'THE AMERICAN RIGHT', logo: 'PALEO', brand: 'youngmajority', tagline: 'Announcement soon.'}),
  audioSrc: z.string().optional().default('bed.wav'),
});
export type Props = z.infer<typeof schema>;
