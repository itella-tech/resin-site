#!/usr/bin/env python3
"""取材動画・音声を、時刻付きの日本語文字起こしにする（mlx-whisper / Apple Silicon）。

使い方:
  python3 transcribe.py <動画または音声> <出力先フォルダ> [--chunk 600] [--overlap 8]

- ffmpeg で 16kHz モノラルに変換し、chunk 秒ごとに overlap 秒重ねて分割して認識する。
- 継ぎ目の重複は、前のチャンクが担当する範囲で切り捨てる。
- 出力: <出力先>/transcript-raw.txt（[HH:MM:SS–HH:MM:SS] 本文）と segments.json。
  raw は自動認識のまま。記事に使う前に、聞き取れない箇所や固有名詞を音声で照合して整える。
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

MODEL = "mlx-community/whisper-large-v3-turbo"


def ts(sec: float) -> str:
    sec = int(round(sec))
    return f"{sec // 3600:02d}:{sec % 3600 // 60:02d}:{sec % 60:02d}"


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    ).stdout.strip()
    return float(out)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("source", type=Path)
    ap.add_argument("outdir", type=Path)
    ap.add_argument("--chunk", type=float, default=600)
    ap.add_argument("--overlap", type=float, default=8)
    a = ap.parse_args()

    import mlx_whisper  # 遅延 import（--help を軽くする）

    a.outdir.mkdir(parents=True, exist_ok=True)
    total = duration(a.source)
    segments = []
    start = 0.0
    i = 0
    while start < total:
        wav = a.outdir / f"chunk-{i:02d}.wav"
        length = a.chunk + a.overlap
        if not wav.exists():
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length), "-i", str(a.source),
                 "-vn", "-ac", "1", "-ar", "16000", str(wav)],
                check=True,
            )
        cache = wav.with_suffix(".json")
        if cache.exists():
            result = json.loads(cache.read_text(encoding="utf-8"))
        else:
            result = mlx_whisper.transcribe(
                str(wav), path_or_hf_repo=MODEL, language="ja", verbose=None,
                temperature=(0.0, 0.2, 0.4), condition_on_previous_text=False,
            )
            cache.write_text(json.dumps(result, ensure_ascii=False), encoding="utf-8")
        # このチャンクが担当する範囲: [start, start+chunk)。最後のチャンクは末尾まで。
        own_end = start + a.chunk if start + a.chunk < total else total + 1
        for s in result["segments"]:
            g0, g1 = start + s["start"], start + s["end"]
            if start > 0 and g0 < start:
                continue
            if g0 >= own_end:
                continue
            text = s["text"].strip()
            if text:
                segments.append({"start": g0, "end": g1, "text": text})
        print(f"chunk {i}: {ts(start)}–{ts(min(start + length, total))} done", file=sys.stderr, flush=True)
        start += a.chunk
        i += 1

    (a.outdir / "segments.json").write_text(json.dumps(segments, ensure_ascii=False, indent=1), encoding="utf-8")
    lines = [f"元ファイル　{a.source.name}", f"収録範囲　00:00:00–{ts(total)}", "自動認識（mlx-whisper）の未照合版", ""]
    lines += [f"[{ts(s['start'])}–{ts(s['end'])}] {s['text']}" for s in segments]
    (a.outdir / "transcript-raw.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(a.outdir / "transcript-raw.txt")


if __name__ == "__main__":
    main()
