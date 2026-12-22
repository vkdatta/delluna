export const name="bell-simple";
export const id="dl_a5eaa88bdeed4cf8b3cd";
export const url=new URL("../icons/ui/status-alerts/bell-simple/bell-simple.svg?v=aaf724a33627c38b17d03407d0bcfb3c2c461d7269f9bc07eef0a961f976eea3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
