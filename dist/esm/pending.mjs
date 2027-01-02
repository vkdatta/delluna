export const name="pending";
export const id="dl_049a256acfadf3b93371";
export const url=new URL("../icons/ui/loading-progress/pending/pending.svg?v=d6b656c23350cf1e21c1e4d2612af1b6ecd101d403690f2cb048fa049cd10bbe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
