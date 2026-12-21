// Pronote 2026.2 écrit « Start(...);}catch » : Pawnote attend la forme sans « ; ».
const nativeFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const response = await nativeFetch(input, init);
  const url = String(input?.url || input);
  if (!/mobile\.[^/?]+\.html/.test(url)) return response;
  const html = (await response.text()).replace(/\)\s*;\s*\}\s*catch/g, ')}catch');
  return new Response(html, { status: response.status, headers: response.headers });
};
