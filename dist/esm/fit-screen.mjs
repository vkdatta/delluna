export const name="fit-screen";
export const id="dl_63761742d7f03d4eda0c";
export const url=new URL("../icons/arrows/expand-collapse/fit-screen/fit-screen.svg?v=3a76ce22e887f5eeb793f1a1059722bb9fdbb98ff9e264554922ef9977749601",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
