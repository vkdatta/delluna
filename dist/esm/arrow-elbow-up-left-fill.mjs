export const name="arrow-elbow-up-left-fill";
export const id="dl_2b3fdbad991a4fa185f0";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-left/arrow-elbow-up-left-fill.svg?v=ff1fef7e32978612f695a9e41ba1d5dfd54002c5a1aca2180566044c8dfdef41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
