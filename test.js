// test.js
test('halaman memiliki tombol dengan id tombolSapa', () => {
    // Simulasi sederhana - cek string HTML
    const fs = require('fs');
    const html = fs.readFileSync('./Index.html', 'utf8');
    expect(html).toContain('id="tombolSapa"');
});

test('script.js memiliki event listener', () => {
    const js = require('fs').readFileSync('./script.js', 'utf8');
    expect(js).toContain('addEventListener');
});