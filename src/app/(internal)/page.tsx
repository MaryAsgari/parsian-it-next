import { redirect } from 'next/navigation';
// SEO: go straight to /fa/ (with the trailing slash) so "/" is one redirect, not 307 /fa then 308 /fa/.
export default function Root() { redirect('/fa/'); }
