export const name="sports-volleyball";
export const id="dl_5c07e4c0cd7615eb8495";
export const url=new URL("../icons/leisure/sports/sports-volleyball/sports-volleyball.svg?v=a75d7ba04ed18f30744565c4ce51dff1f2f9d86841874d69abcb252285ea9de4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
