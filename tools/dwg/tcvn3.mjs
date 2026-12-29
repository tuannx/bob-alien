// Accurate TCVN3 (ABC / .VnTime) -> Unicode UTF-8 converter for Vietnamese CAD drawings.
// Preserves ASCII, AutoCAD control codes (%%U/%%C/%%D/%%P), and already-UTF-8 Vietnamese text.

// Complete TCVN3 (ABC) single-byte codepoint mapping (0x80..0xFF).
// Standard mapping published by Vietnamese IT standards (TCVN 5712:1993).
const TCVN3_MAP = {
  0xA1: 'Ă', 0xA2: 'Â', 0xA3: 'Ê', 0xA4: 'Ô', 0xA5: 'Ơ', 0xA6: 'Ư', 0xA7: 'Đ',
  0xA8: 'ă', 0xA9: 'â', 0xAA: 'ê', 0xAB: 'ô', 0xAC: 'ơ', 0xAD: 'ư', 0xAE: 'đ',
  0xB5: 'à', 0xB6: 'ả', 0xB7: 'ã', 0xB8: 'á', 0xB9: 'ạ',
  0xBB: 'ằ', 0xBC: 'ẳ', 0xBD: 'ẵ', 0xBE: 'ắ',
  0xC6: 'ặ',
  0xC7: 'ầ', 0xC8: 'ẩ', 0xC9: 'ẫ', 0xCA: 'ấ', 0xCB: 'ậ',
  0xCC: 'è', 0xCE: 'ẻ', 0xCF: 'ẽ', 0xD0: 'é', 0xD1: 'ẹ',
  0xD2: 'ề', 0xD3: 'ể', 0xD4: 'ễ', 0xD5: 'ế', 0xD6: 'ệ',
  0xD7: 'ì', 0xD8: 'ỉ', 0xDC: 'ĩ', 0xDD: 'í', 0xDE: 'ị',
  0xDF: 'ò', 0xE1: 'ỏ', 0xE2: 'õ', 0xE3: 'ó', 0xE4: 'ọ',
  0xE5: 'ồ', 0xE6: 'ổ', 0xE7: 'ỗ', 0xE8: 'ố', 0xE9: 'ộ',
  0xEA: 'ờ', 0xEB: 'ở', 0xEC: 'ỡ', 0xED: 'ớ', 0xEE: 'ợ',
  0xEF: 'ù', 0xF1: 'ủ', 0xF2: 'ũ', 0xF3: 'ú', 0xF4: 'ụ',
  0xF5: 'ừ', 0xF6: 'ử', 0xF7: 'ữ', 0xF8: 'ứ', 0xF9: 'ự',
  0xFA: 'ỳ', 0xFB: 'ỷ', 0xFC: 'ỹ', 0xFD: 'ý', 0xFE: 'ỵ',
};

// Characteristic TCVN3 bytes that rarely appear in plain Latin-1 Vietnamese UTF-8 strings.
const UNICODE_VIET_RE = /[\u0100-\u1EFF]/;

// Strip AutoCAD formatting tags like %%U, %%C, %%D, %%P, \P, {\f...;...}
export function cleanCadText(raw) {
  let s = String(raw ?? '');
  // Convert AutoCAD special symbols
  s = s.replace(/%%[uUoO]/g, '');
  s = s.replace(/%%[cC]/g, 'Ø');
  s = s.replace(/%%[dD]/g, '°');
  s = s.replace(/%%[pP]/g, '±');
  s = s.replace(/\\P/gi, ' ');
  s = s.replace(/\\~/g, ' ');
  // Unwrap simple MTEXT inline formatting blocks { ... }
  s = s.replace(/\\[A-Za-z][^;]*;/g, '');
  s = s.replace(/[{}]/g, '');
  return s.replace(/\s+/g, ' ').trim();
}

export function isLikelyTcvn3(str, fontHint = '') {
  if (!str || UNICODE_VIET_RE.test(str)) return false;
  const fh = String(fontHint || '').toLowerCase();
  if (fh.includes('.vn') || fh.includes('vntime') || fh.includes('tcvn') || fh.includes('abc') || /^vh(arial|time|avan|black|romanu|helv)/.test(fh)) {
    return true;
  }
  let highCount = 0;
  let mappedCount = 0;
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code >= 0x80 && code <= 0xFF) {
      highCount++;
      if (TCVN3_MAP[code] !== undefined) mappedCount++;
    } else if (code > 0xFF) {
      return false;
    }
  }
  return highCount > 0 && mappedCount === highCount;
}

export function decodeTcvn3(str, fontHint = '') {
  if (!isLikelyTcvn3(str, fontHint)) return str;
  let out = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    out += (code >= 0x80 && code <= 0xFF && TCVN3_MAP[code] !== undefined)
      ? TCVN3_MAP[code]
      : str[i];
  }
  return out;
}

export function decodeCadText(raw, fontHint = '') {
  const cleaned = cleanCadText(raw);
  return decodeTcvn3(cleaned, fontHint);
}
