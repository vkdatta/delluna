export const name="ink-highlighter";
export const id="dl_c8c59ca2e193df630e4d";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter/ink-highlighter.svg?v=953e18e3922c976dc2dcfb94bf0f2f21a1da44ebfc39a36efecbe023e5323580",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
