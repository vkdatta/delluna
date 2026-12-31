export const name="escalator-up-thin";
export const id="dl_2751cc0e30a146969985";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator-up/escalator-up-thin.svg?v=cbb8a70c78b7daee9f8aafd49c867a023df6bc55d9b502087fbfbe2342bca745",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
