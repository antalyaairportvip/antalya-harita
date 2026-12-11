#!/usr/bin/env python3
"""Orijinal müzik motoru (ücretsiz): MIDI (mido) -> FluidSynth + FluidR3_GM -> pedalboard efektleri + sentez efektler.
Kullanım (Python'dan):  from muzik import Beste; b=Beste(bpm=90); b.nota(kanal,program,vurus,sure,perde,hiz); b.efekt('riser',t,sure); b.yaz('cikti.wav', toplam_sn)
"""
import mido, numpy as np, subprocess, os, tempfile, soundfile as sf
from pedalboard import Pedalboard, Reverb, Compressor, HighpassFilter, LowpassFilter, Gain, Limiter
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; SR = 44100
class Beste:
    def __init__(self, bpm=90): self.bpm = bpm; self.notalar = []; self.programlar = {}; self.efektler = []; self.cc = []
    def sn(self, vurus): return vurus * 60.0 / self.bpm
    def nota(self, kanal, program, vurus, sure, perde, hiz=90):
        self.programlar[kanal] = program; self.notalar.append((kanal, vurus, sure, perde, hiz))
    def akor(self, kanal, program, vurus, sure, perdeler, hiz=80):
        for p in perdeler: self.nota(kanal, program, vurus, sure, p, hiz)
    def ses(self, kanal, vurus, deger): self.cc.append((kanal, vurus, 7, deger))  # kanal ses seviyesi otomasyonu
    def efekt(self, tur, t, sure=1.0, guc=1.0): self.efektler.append((tur, t, sure, guc))
    def _midi(self, yol):
        mf = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm)))
        ev = []
        for k, p in self.programlar.items(): ev.append((0, 0, mido.Message('program_change', channel=k, program=p)))
        for k, v, s, p, h in self.notalar:
            ev.append((int(v * 480), 2, mido.Message('note_on', channel=k, note=p, velocity=h)))
            ev.append((int((v + s) * 480), 1, mido.Message('note_off', channel=k, note=p, velocity=0)))
        for k, v, c, d in self.cc: ev.append((int(v * 480), 0, mido.Message('control_change', channel=k, control=c, value=d)))
        ev.sort(key=lambda e: (e[0], e[1])); t0 = 0
        for t, _, m in ev: tr.append(m.copy(time=t - t0)); t0 = t
        mf.save(yol)
    def _sfx(self, n):
        out = np.zeros((n, 2)); rng = np.random.default_rng(7)
        for tur, t, sure, g in self.efektler:
            i0 = int(t * SR); m = int(sure * SR); tt = np.arange(m) / SR
            if tur == 'riser':      # yükselen filtreli gürültü + yükselen ton, t anında BİTER
                i0 = int((t - sure) * SR); nz = rng.standard_normal(m); env = (tt / sure) ** 2.2
                f = 200 + 5000 * (tt / sure) ** 2; ph = 2 * np.pi * np.cumsum(f) / SR
                x = (nz * .35 + np.sin(ph) * .25) * env
                x = np.convolve(x, np.ones(8) / 8, 'same')
            elif tur == 'whoosh':   # geçiş süpürmesi
                nz = rng.standard_normal(m); env = np.sin(np.pi * tt / sure) ** 2
                x = np.convolve(nz, np.ones(20) / 20, 'same') * env * 1.4
            elif tur == 'impact':   # derin vuruş + kuyruk
                f = 55 * np.exp(-tt * 3) + 35; ph = 2 * np.pi * np.cumsum(f) / SR
                x = np.sin(ph) * np.exp(-tt * 2.2) * 1.1 + rng.standard_normal(m) * np.exp(-tt * 25) * .5
            elif tur == 'parilti':  # altın ışıltı (çan sesleri)
                x = sum(np.sin(2 * np.pi * fr * tt) * np.exp(-tt * (3 + k)) * .2 for k, fr in enumerate([2093, 2637, 3136, 4186]))
            else: continue
            i0 = max(0, i0); x = x[: max(0, n - i0)] * g
            out[i0:i0 + len(x), 0] += x; out[i0:i0 + len(x), 1] += x
        return out
    def yaz(self, yol, toplam, sonda_solma=1.5):
        d = tempfile.mkdtemp(dir=os.environ.get('TMPDIR')); mid = os.path.join(d, 'm.mid'); wav = os.path.join(d, 'm.wav')
        self._midi(mid)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.8', '-r', str(SR), '-F', wav, SF2, mid], check=True, capture_output=True)
        a, sr = sf.read(wav); n = int(toplam * SR)
        a = np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]
        a = Pedalboard([HighpassFilter(35), Reverb(room_size=.75, wet_level=.22, dry_level=.85, width=1.0),
                        Compressor(threshold_db=-18, ratio=2.5, attack_ms=15, release_ms=200)])(a.T.astype(np.float32), SR).T
        s = Pedalboard([Reverb(room_size=.6, wet_level=.3, dry_level=.8)])(self._sfx(n).T.astype(np.float32), SR).T
        m = a + s * .8
        k = int(sonda_solma * SR); m[-k:] *= np.linspace(1, 0, k)[:, None]
        m = Pedalboard([Limiter(threshold_db=-1.0)])(m.T.astype(np.float32), SR).T
        pk = np.abs(m).max(); m = m / pk * 0.89 if pk > 0 else m
        sf.write(yol, m, SR); return yol
