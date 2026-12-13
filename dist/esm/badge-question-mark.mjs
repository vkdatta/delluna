export const name="badge-question-mark";
export const id="dl_6569cf4753864b618931";
export const url=new URL("../icons/people/users-accounts/badge-question-mark/badge-question-mark.svg?v=3e47e2d011b18e283bccea77b6301b6ca2e9e973314cd1bae487d44931b26cad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
