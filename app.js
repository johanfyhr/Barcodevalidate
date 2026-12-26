const $ = id => document.getElementById(id);
let scanner = null;

function show(code, format) {
  if (!code) return;
  const parsed = parseGS1(code, format);
  let v = validate(code.replace(/^\x1d/, ''), format);
  if (parsed?.gtin && !v.gtin) v = { ...validate(parsed.gtin, 'ITF'), type: v.type };
  $('result').replaceChildren(validationCard(v, code.replace(/\x1d/g, ' | ')));
  if (parsed) $('result').append(gs1Card(parsed));
}

async function stop() {
  if (!scanner) return;
  const active = scanner;
  scanner = null;
  await active.stop();
  active.clear();
  $('scan').textContent = 'Scan barcode';
}

async function start() {
  if (scanner) return stop();
  $('scan').disabled = true;
  $('result').replaceChildren();
  try {
    const F = Html5QrcodeSupportedFormats;
    const next = new Html5Qrcode('reader', {
      formatsToSupport: [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.CODE_39,
        F.ITF, F.QR_CODE, F.DATA_MATRIX],
      expe
