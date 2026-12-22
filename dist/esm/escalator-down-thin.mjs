export const name="escalator-down-thin";
export const id="dl_b7c7f912f26540f58558";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator-down/escalator-down-thin.svg?v=8e7d12b39af1da53ebac54b763474da6af51cb6b7442e5ba0e81bf1aa5e14ad0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
