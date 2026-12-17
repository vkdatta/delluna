export const name="pants-thin";
export const id="dl_10d89dca33a648f5bf4f";
export const url=new URL("../icons/leisure/fashion/pants/pants-thin.svg?v=7704f0738ba552140d57444ce7c6cfbe4908422798506f1d57302b2d1363acf4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
