export const name="person-simple-ski-thin";
export const id="dl_389b627389a043e884f3";
export const url=new URL("../icons/people/users-accounts/person-simple-ski/person-simple-ski-thin.svg?v=fd92622dc3a266d35931aef0e67d266ca563a2e377e8ee8686d3961c0023c218",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
