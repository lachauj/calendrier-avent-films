#!/usr/bin/env python3
"""Génère noel.wav : « Jingle Bells » (James Lord Pierpont, 1857, domaine public)
jouée par un petit synthé de boîte à musique.

Aucune dépendance : seulement la bibliothèque standard de Python.
Usage : python3 make-music.py   (écrit noel.wav à côté du script)
"""
import math
import struct
import wave
from pathlib import Path

SR = 16000       # fréquence d'échantillonnage (Hz)
BEAT = 0.42      # durée d'une noire (secondes)
PEAK = 0.55      # niveau maximal (0 à 1) : discret, iOS ne permet pas de régler le volume
REST_BEATS = 2   # silence final : laisse mourir les dernières notes avant la boucle

SEMITONE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def freq(note, octave):
    return 440.0 * 2 ** ((SEMITONE[note] - 9 + 12 * (octave - 4)) / 12)


# --- Partition : (note, octave, durée en temps) ---------------------------------

# « Jingle bells, jingle bells, jingle all the way »
LINE_1 = [("E", 4, 1), ("E", 4, 1), ("E", 4, 2)] * 2
LINE_2 = [("E", 4, 1), ("G", 4, 1), ("C", 5, 1.5), ("D", 5, 0.5), ("E", 5, 4)]
# « Oh what fun it is to ride in a one-horse open sleigh »
LINE_3 = [("F", 5, 1), ("F", 5, 1), ("F", 5, 1.5), ("F", 5, 0.5)]
LINE_4 = [("F", 5, 1), ("E", 5, 1), ("E", 5, 1), ("E", 5, 0.5), ("E", 5, 0.5)]
# fin de la première reprise (mène au refrain suivant) puis conclusion
END_A = [("E", 5, 1), ("D", 5, 1), ("D", 5, 1), ("E", 5, 1), ("D", 5, 2), ("G", 4, 2)]
END_B = [("G", 5, 1), ("G", 5, 1), ("F", 5, 1), ("D", 5, 1), ("C", 5, 4)]

CHORUS = LINE_1 + LINE_2 + LINE_3 + LINE_4
MELODY = CHORUS + END_A + CHORUS + END_B  # 64 temps

# accompagnement : (temps de départ, note, octave) pour un refrain de 32 temps
BASS_CHORUS = [
    (0, "C", 3), (2, "G", 3), (4, "C", 3), (6, "G", 3),
    (8, "C", 3), (10, "G", 3), (12, "C", 3), (14, "G", 3),
    (16, "F", 3), (18, "C", 4), (20, "F", 3), (22, "C", 4),
]
BASS_END_A = [(24, "C", 3), (26, "G", 3), (28, "G", 3), (30, "D", 4)]
BASS_END_B = [(24, "C", 3), (26, "G", 3), (28, "C", 3)]


def build_events():
    events = []  # (début en temps, fréquence, durée en temps, amplitude, type)

    beat = 0.0
    for note, octave, dur in MELODY:
        events.append((beat, freq(note, octave), dur, 1.0, "mel"))
        beat += dur

    for offset, bass_end in ((0, BASS_END_A), (32, BASS_END_B)):
        for start, note, octave in BASS_CHORUS + bass_end:
            events.append((offset + start, freq(note, octave), 2, 0.5, "bass"))

    return events, beat


def add_note(buf, start_beat, f, dur_beats, amp, kind):
    """Un son de boîte à musique : fondamentale + harmoniques qui s'éteignent vite."""
    tau = 0.5 if kind == "mel" else 0.9
    start = int(start_beat * BEAT * SR)
    dur = dur_beats * BEAT
    length = int((dur + 1.6) * SR)
    w = 2 * math.pi * f
    for i in range(length):
        idx = start + i
        if idx >= len(buf):
            break
        t = i / SR
        env = math.exp(-t / tau)
        if t < 0.003:
            env *= t / 0.003
        if t > dur:
            env *= math.exp(-(t - dur) / 0.2)
        s = (
            math.sin(w * t)
            + 0.38 * math.sin(2 * w * t) * math.exp(-t / 0.25)
            + 0.14 * math.sin(3 * w * t) * math.exp(-t / 0.12)
            + 0.05 * math.sin(5.4 * w * t) * math.exp(-t / 0.06)
        )
        buf[idx] += amp * env * s


def render():
    events, total_beats = build_events()
    loop_n = int((total_beats + REST_BEATS) * BEAT * SR)
    tail_n = int(3.5 * SR)
    dry = [0.0] * (loop_n + tail_n)

    for event in events:
        add_note(dry, *event)

    # petit écho pour l'ambiance
    d1, d2 = int(0.30 * SR), int(0.60 * SR)
    wet = dry[:]
    for i in range(len(dry)):
        if i >= d1:
            wet[i] += 0.22 * dry[i - d1]
        if i >= d2:
            wet[i] += 0.10 * dry[i - d2]

    # boucle sans à-coup : la fin du son vient se mélanger au début
    for i in range(loop_n, len(wet)):
        wet[i - loop_n] += wet[i]
    return wet[:loop_n]


def main():
    pcm = render()
    top = max(abs(v) for v in pcm) or 1.0
    scale = PEAK * 32767 / top
    out = Path(__file__).with_name("noel.wav")
    with wave.open(str(out), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(SR)
        wav.writeframes(b"".join(struct.pack("<h", int(v * scale)) for v in pcm))
    print(f"{out.name} : {len(pcm) / SR:.1f} s, {out.stat().st_size / 1024:.0f} Ko")


if __name__ == "__main__":
    main()
