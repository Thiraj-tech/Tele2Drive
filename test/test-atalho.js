'use strict';
const assert = require('assert');
const path = require('path');
const { alvo, criarAtalho } = require('../src/atalho');

const raiz = 'C:\\My code\\Tele2Drive';
assert.deepStrictEqual(alvo({ empacotado: false, execPath: 'C:\\e\\electron.exe', raiz }), { target: 'C:\\e\\electron.exe', args: '"C:\\My code\\Tele2Drive"', cwd: raiz });
assert.strictEqual(alvo({ empacotado: true, execPath: 'C:\\tmp\\x.exe', portatil: 'D:\\Tele2Drive.exe', raiz }).target, 'D:\\Tele2Drive.exe', 'portable: the real file, not the temporary copy');
let feito;
const app = { isPackaged: false, getPath: () => 'C:\\Desk' };
assert.strictEqual(criarAtalho({ app, shell: { writeShortcutLink: (p, op, o) => { feito = o; return true; } } }, raiz), path.join('C:\\Desk', 'Tele2Drive.lnk'));
assert.ok(feito.icon.endsWith('icon.ico'));
assert.throws(() => criarAtalho({ app, shell: { writeShortcutLink: () => false } }, raiz));
console.log('ALL OK');
