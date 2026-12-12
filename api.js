/* Penghubung ke server Apps Script. Token login disimpan di HP (localStorage) sampai siswa menekan Keluar. */
(function () {
  const K = 'pusat.token';
  window.API = {
    token: () => localStorage.getItem(K),
    simpanToken: t => (t ? localStorage.setItem(K, t) : localStorage.removeItem(K)),
    async panggil(aksi, data) {
      const url = (window.KONFIG || {}).API_URL || '';
      if (!url || url.indexOf('ISI-') === 0) throw new Error('Alamat server belum diisi di config.js.');
      let r;
      try {
        // text/plain agar tidak perlu izin CORS tambahan dari Apps Script
        r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ aksi, token: API.token(), data: data || {} }) });
      } catch (e) { throw new Error('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.'); }
      let j;
      try { j = await r.json(); } catch (e) { throw new Error('Jawaban server tidak terbaca. Pastikan Apps Script sudah diterapkan untuk "Siapa saja".'); }
      if (!j.ok) {
        const e = new Error(j.pesan || 'Gagal.'); e.kode = j.kode;
        if (j.kode === 'sesi') API.simpanToken(null);
        throw e;
      }
      return j;
    }
  };
})();
